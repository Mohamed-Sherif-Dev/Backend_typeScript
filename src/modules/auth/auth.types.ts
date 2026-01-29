export type UserRole = "user" | "admin";

export interface IUser {
  email: string;
  phone?: string;
  password: string;
  role: UserRole;
  isVerified: boolean;
  otp?: string;
  otpExpiry?: Date;
  refreshToken?: string;
  id?: string;

  comparePassword(candidata: string): Promise<boolean>;
}
