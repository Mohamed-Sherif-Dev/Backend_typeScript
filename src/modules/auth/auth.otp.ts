import crypto from "crypto";
import bcrypt from "bcryptjs";

export const generateOTP = () => {
  const otp = crypto.randomInt(100000, 999999).toString();
  const hashedOTP = bcrypt.hashSync(otp, 10);

  const expiresAt = new Date();
  expiresAt.setMinutes(expiresAt.getMinutes() + 10);

  return { otp, hashedOTP, expiresAt };
};
