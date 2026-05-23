import { Router, type Request, type Response } from "express";

const router = Router();

router.get("/", (req:Request, res:Response) => {
  res.json({
    success: true,
    message: "DevPulse API Running 🚀",
  });
});

export default router;