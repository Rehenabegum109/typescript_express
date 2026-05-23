import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/apperror";

export const authorize =
  (...roles: ("maintainer" | "contributor")[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!roles.includes(req.user.role)) {
     throw new AppError("Forbidden", 403);
    }

    next();
  };