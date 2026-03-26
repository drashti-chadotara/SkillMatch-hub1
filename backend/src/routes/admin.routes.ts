import express from "express";
import multer from "multer";

import {
  adminLogin,
  getAdminProfile,
  updateAdminProfile,
} from "../controllers/admin.controller";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/login", adminLogin);

router.get("/:id", getAdminProfile);
router.put("/:id", upload.single("avatar"), updateAdminProfile);

export default router;