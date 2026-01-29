import jwt from "jsonwebtoken";

interface IPayload {
  id: string;
  role?: string;
}

export const generateAccessToken = (payload: IPayload) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET! as string, {
    expiresIn: "15m",
  });
};


export const generateRefreshToken = (payload: IPayload) => {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET! as string, {
    expiresIn: "7d",
  });
};