import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Worker from "../models/Worker.model";

export interface AuthRequest extends Request {
  user?: { id: string };
}

export default async function workerAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Token missing" });
    }

    // Bearer TOKEN remove
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Invalid token format" });
    }

    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET!
    );

    const worker = await Worker.findById(decoded.id);

    if (!worker) {
      return res.status(401).json({ message: "Worker not found" });
    }

    req.user = { id: decoded.id };

    next();

  } catch (err) {

    console.log("AUTH ERROR:", err);

    return res.status(401).json({
      message: "Auth Failed"
    });

  }
}