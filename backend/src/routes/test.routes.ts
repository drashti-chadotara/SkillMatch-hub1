import { Router } from "express";
import multer from "multer";
import {
  addTest,
  getAllTests,
  getTestById,
  deleteTest,
  updateTest,
  getFormattedQuestions
} from "../controllers/test.controller";

const router = Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

/* Worker — formatted questions (IMPORTANT) */
router.get("/formatted/:category", getFormattedQuestions);

/* Admin — CRUD */
router.post("/", upload.single("image"), addTest);
router.get("/", getAllTests);
router.get("/:id", getTestById);
router.put("/:id", upload.single("image"), updateTest);
router.delete("/:id", deleteTest);

export default router;