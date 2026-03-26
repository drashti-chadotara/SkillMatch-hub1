import { Router } from "express";

import {
  getAllWorkers,
  getWorkerById,
  blockWorker,
  unblockWorker,
  workerForgotPassword,
  workerVerifyOtp,
  workerResetPassword,
  getWorkerProfile,
  updateWorkerProfile,
  submitScore
} from "../controllers/worker.controller";

import { registerWorker, workerLogin } from "../controllers/auth.controller";
import workerAuth from "../middleware/workerAuth.middleware";
import multer from "multer";

const upload = multer({ dest: "uploads/" });

const router = Router();

/* AUTH */

router.post("/register", registerWorker);
router.post("/login", workerLogin);

/* OTP */

router.post("/forgot-password", workerForgotPassword);
router.post("/verify-otp", workerVerifyOtp);
router.post("/reset-password", workerResetPassword);

/* PROFILE */

router.get("/profile", workerAuth, getWorkerProfile);

router.put(
  "/profile",
  workerAuth,
  upload.fields([
    { name: "certImages" },
    { name: "portfolioImages" }
  ]),
  updateWorkerProfile
);
router.post("/submit-score", submitScore);
/* ADMIN */

router.get("/all", getAllWorkers);
router.get("/:id", getWorkerById);

router.put("/:id/block", blockWorker);
router.put("/:id/unblock", unblockWorker);

export default router;