import { Router } from "express";
import {
  registerBusiness,
  loginBusiness,
  getAllBusinesses,
  getBusinessById,
  blockBusiness,
  unblockBusiness,
   businessForgotPassword,
  businessVerifyOtp,
  businessResetPassword,
  updateBusinessProfile
} from "../controllers/business.controller";

const router = Router();

router.post("/register", registerBusiness);
router.post("/login", loginBusiness);

router.get("/all", getAllBusinesses);

router.get("/:id", getBusinessById);

router.put("/:id/block", blockBusiness);
router.put("/:id/unblock", unblockBusiness);
router.post("/forgot-password", businessForgotPassword);
router.post("/verify-otp", businessVerifyOtp);
router.post("/reset-password", businessResetPassword);
router.put("/:id", updateBusinessProfile);

export default router;