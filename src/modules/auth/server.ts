import bcrypt from "bcryptjs";
import User from "./auth.model";

interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export const verifyOtp = async (payload: VerifyOtpPayload) => {
  const user = await User.findOne({
    email: payload.email,
  }).select("+otp +otpExpiry +isVerified");

if (!user) {
  throw new Error("User not found");
}

if (user.isVerified === true) {
  throw new Error("User already verified");
}

if (!user.otp || !user.otpExpiry) {
  throw new Error("OTP not found");
}

if (user.otpExpiry < new Date()) {
  throw new Error("OTP expired");
}

const isMatch = await bcrypt.compare(payload.otp, user.otp);
if (!isMatch) {
  throw new Error("Invalid OTP");
}

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpiry = undefined;
  await user.save();

  return {
    message: "Account verified successfully",
  };
};
