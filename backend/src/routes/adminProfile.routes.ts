import express from "express";
import {
  getAdminProfile,
  updateAdminProfile,
} from "../controllers/admin.controller";   // using admin.controller

import multer from "multer";

// upload middleware
const upload = multer({ dest: "uploads/" });

const router = express.Router();

// GET PROFILE
router.get("/:id", getAdminProfile);

// UPDATE PROFILE
router.put("/:id", upload.single("avatar"), updateAdminProfile);

export default router;