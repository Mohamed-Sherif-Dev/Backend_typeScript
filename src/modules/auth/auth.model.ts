import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";
import { IUser } from "./auth.types";

interface IUserDocument extends IUser, Document {}

const UserSchema = new Schema<IUserDocument>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String,
      select: false,
    },
    otpExpiry: {
      type: Date,
    },
    refreshToken: {
      type: String,
      select: false,
    }
  },
  {
    timestamps: true,
  }
);

// Hash Password
UserSchema.pre("save", async function (this: IUserDocument) {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare Password
UserSchema.methods.comparePassword = async function (
  this: IUserDocument,
  candidata: string
): Promise<boolean> {
  return await bcrypt.compare(candidata, this.password);
};

const User = mongoose.model<IUserDocument>("User", UserSchema);
export default User;
