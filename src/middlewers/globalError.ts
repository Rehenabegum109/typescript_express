import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/apperror";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("ERROR:", err);

  // default values
  let statusCode = 500;
  let message = "Internal Server Error";

  // AppError handling
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // JWT error handling
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token format";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};