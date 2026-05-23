
import bcrypt from "bcrypt";
import { createUserDB, getUserByEmailDB } from "./auth.service";
import type { Request, Response } from "express";
import { generateToken } from "../../utils/jwt";
import { AppError } from "../../utils/apperror";



export const signupController = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await getUserByEmailDB(email);
    
  if (existingUser) {
    throw new AppError("User already exists", 400);
  }


    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUserDB(name, email, hashedPassword, role);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {


  return res.status(500).json({
    success: false,
    message: (error as any).message, 
  });
}
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await getUserByEmailDB(email);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
       throw new AppError("Invalid credentials", 401);
    }

    const token = generateToken
    ({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};