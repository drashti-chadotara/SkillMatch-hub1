import { Router } from "express";
import {
  addWorkerTest,
  getAllWorkerTests,
  getWorkerTestsByCategory,
  deleteWorkerTest,
} from "../controllers/WorkerTest.controller";

const router = Router();

// ADMIN: add
router.post("/", addWorkerTest);

// ADMIN: get all
router.get("/", getAllWorkerTests);

// WORKER: get questions (correct)
router.get("/category/:category", getWorkerTestsByCategory);

// ADMIN: delete
router.delete("/:id", deleteWorkerTest);

export default router;