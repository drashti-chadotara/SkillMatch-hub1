import { Router } from "express";
import {
  sendHireRequest,
  getWorkerRequests,
  updateHireStatus,
  getRequestCount,
  getRequestStatus,
  getCompletedMatches,
  markWorkDone,
  getBusinessRequests,
  getCompletedJobsByBusiness
} from "../controllers/hire.controller";
import { cancelHireRequest } from "../controllers/hire.controller";
import { workerSendRequest } from "../controllers/hire.controller";




const router = Router();

// BUSINESS → hire request
router.post("/send-request", sendHireRequest);

// WORKER → all requests
router.get("/worker/:workerId", getWorkerRequests);

// WORKER → update status
router.put("/update/:requestId", updateHireStatus);

// REQUEST STATUS
router.get("/status", getRequestStatus);

// REQUEST COUNT
router.get("/count/:workerId", getRequestCount);

// ADMIN → completed matches
router.get("/completed", getCompletedMatches);

router.put("/complete/:requestId", markWorkDone);
router.delete("/cancel-request", cancelHireRequest);
router.post("/worker-send-request", workerSendRequest);
router.get("/business/:businessId", getBusinessRequests);
router.get("/completed/:businessId", getCompletedJobsByBusiness);

export default router;