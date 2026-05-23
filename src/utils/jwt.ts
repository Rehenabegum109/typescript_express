import jwt from "jsonwebtoken";
import config from "../config/config";



export const generateToken = (payload: { id: number; role: string, email: string }) => {
  return jwt.sign(payload, config.secret as string, {
    expiresIn: "7d",
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.secret as string);
};