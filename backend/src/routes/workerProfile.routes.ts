import { Router } from "express";

import {
getWorkerProfile,
updateWorkerProfile
} from "../controllers/workerProfile.controller";

const router = Router();

router.get("/:workerId",getWorkerProfile);

router.put("/:workerId",updateWorkerProfile);

export default router;