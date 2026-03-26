import { Router } from "express";
import {
  registerWorker,
  workerLogin,   // ← Correct name from controller
} from "../controllers/auth.controller";

const router = Router();

// REGISTER Worker
router.post("/worker/register", registerWorker);

// LOGIN Worker
router.post("/worker/login", workerLogin);

export default router;