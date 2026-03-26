import { Router } from "express";
import {
  getCategories,
  addCategory,
  deleteCategory,
  getCategoryUsage
} from "../controllers/category.controller";

const router = Router();

// GET all categories
router.get("/", getCategories);

// ADD new category
router.post("/", addCategory);
router.get("/:id/usage", getCategoryUsage);

// DELETE category
router.delete("/:id", deleteCategory);

export default router;