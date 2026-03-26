import express from "express";
import { matchWorkers, assignWorker, completeJob } from "../controllers/match.controller";

const router = express.Router();

router.get("/match/:jobId", matchWorkers);
router.post("/assign", assignWorker);
router.put("/complete/:jobId", completeJob);

export default router;