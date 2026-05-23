
// import jwt from "jsonwebtoken";

// import config from "../config/config";
// import type { NextFunction, Request, Response } from "express";
// import type { AuthUser } from "./auth";


// export const auth = (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader) {
//       return res.status(401).json({
//         success: false,
//         message: "No token provided",
//       });
//     }

//     const token = authHeader.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid token format",
//       });
//     }

// const decoded = jwt.verify(token, config.secret as string) as AuthUser;
// req.user = decoded;

//     next();
//   } catch (err) {
//     return res.status(401).json({
//       success: false,
//       message: "Invalid or expired token",
//     });
//   }
// };


import jwt from "jsonwebtoken";
import config from "../config/config";
import type { NextFunction, Request, Response } from "express";
import type { AuthUser } from "./auth";
import { AppError } from "../utils/apperror";

export const auth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization;

   if (!token) {
      throw new AppError( "No token provided", 401);
    }

    const decoded = jwt.verify(
      token,
      config.secret as string
    ) as AuthUser;

    req.user = decoded;

    next();
  } catch (err) {
    throw new AppError( "Invalid or expired token", 401);
  }
};