import express from "express";
import { getReports } from "../controllers/report.controller";

const router = express.Router();

router.get("/", getReports);

export default router;