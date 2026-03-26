import { Router } from "express";
import {
postJob,
getJobsByCategory,
getMatchedWorkers,
getJobsByBusiness,
repostJob,
updateJob,
getAllJobs
} from "../controllers/job.controller";
//import { getActiveJobs } from "../controllers/job.controller";
import { toggleJobStatus } from "../controllers/job.controller";

const router = Router();

router.post("/post-job", postJob);

router.get("/category/:category", getJobsByCategory);

router.get("/workers/:category", getMatchedWorkers);

// NEW
router.get("/business/:businessId", getJobsByBusiness);
//router.get("/active", getActiveJobs);
router.put("/repost/:jobId", repostJob);
router.put("/status/:jobId", toggleJobStatus);
router.put("/update/:jobId", updateJob);
router.get("/",getAllJobs);



export default router;