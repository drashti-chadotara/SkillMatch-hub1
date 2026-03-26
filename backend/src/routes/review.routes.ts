import { Router } from "express";
import { createReview,getReviews } from "../controllers/review.controller";

const router = Router();

router.post("/create",createReview);

router.get("/:userId",getReviews);

export default router;