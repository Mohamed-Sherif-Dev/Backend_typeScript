import User from "./auth.model";
import { generateOTP } from "./auth.otp";
import { sendOTPEmail } from "./auth.mail";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt";
import jwt, { JwtPayload } from "jsonwebtoken";

interface RegisterPayload {
  email: string;
  password: string;
}

interface ResendOtpPayload {
  email: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const registerUser = async (payload: RegisterPayload) => {
  const exists = await User.findOne({ email: payload.email });

  if (exists) {
    throw new Error("Email already exists");
  }

  const { otp, hashedOTP, expiresAt } = generateOTP();

  const user = await User.create({
    email: payload.email,
    password: payload.password,
    otp: hashedOTP,
    otpExpiry: expiresAt,
    isVerified: false,
  });

  await sendOTPEmail(user.email, otp);

  return {
    message: "OTP sent to your email",
  };
};

export const resendOtp = async (payload: ResendOtpPayload) => {
  const user = await User.findOne({ email: payload.email }).select(
    "+otp +otpExpiry +isVerified"
  );

  if (!user) {
    throw new Error("User not found");
  }

  if (user.isVerified) {
    throw new Error("User already verified");
  }

  const { otp, hashedOTP, expiresAt } = generateOTP();

  user.otp = hashedOTP;
  user.otpExpiry = expiresAt;
  await user.save();

  await sendOTPEmail(user.email, otp);

  return {
    message: "OTP sent to your email",
  };
};

export const loginUser = async (payload: LoginPayload) => {
  const user = await User.findOne({ email: payload.email }).select(
    "+password +isVerified +role +refreshToken"
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  if (!user.isVerified) {
    throw new Error("Please verify your account");
  }

  const isMatch = await bcrypt.compare(payload.password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken({
    id: user._id.toString(),
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    id: user._id.toString(),
    role: user.role,
  });

  user.refreshToken = refreshToken;
  await user.save();

  return {
    accessToken,
    refreshToken,
  };
};

export const refreshAccessToken = async (token: string) => {
  const decoded = jwt.verify(
    token,
    process.env.JWT_REFRESH_SECRET as string
  ) as JwtPayload;

  const user = await User.findById(decoded.id).select("+refreshToken +role");

  if (!user || user.refreshToken !== token) {
    throw new Error("Invalid token");
  }

  const newAccessToken = generateAccessToken({
    id: user._id.toString(),
    role: user.role,
  });

  return {
    accessToken: newAccessToken,
  };
};

export const logoutUser = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }
user.refreshToken = undefined
  await user.save();

  return {
    message: "Logged out successfully",
  };
};
