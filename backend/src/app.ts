import express, { Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

/* ROUTES */

import adminRoutes from "./routes/admin.routes";
import adminProfileRoutes from "./routes/adminProfile.routes";
import reportRoutes from "./routes/report.routes";
import matchRoutes from "./routes/match.routes";
import dashboardRoutes from "./routes/dashboard.routes";

import workerRoutes from "./routes/worker.routes";
import businessRoutes from "./routes/business.routes";

import categoryRoutes from "./routes/category.routes";
import skillTestRoutes from "./routes/test.routes";
import workerTestRoutes from "./routes/workerTest.routes";

import authRoutes from "./routes/auth.routes";
import jobRoutes from "./routes/job.routes";
import hireRoutes from "./routes/hire.routes";
import reviewRoutes from "./routes/review.routes";
import chatRoutes from "./routes/chat.routes";

import aiRoutes from "./routes/ai.routes";

/* APP */

const app: Application = express();

/* MIDDLEWARE */

app.use(cors());
app.use(express.json());
app.use(cookieParser());

/* STATIC */

app.use("/uploads", express.static("uploads"));

/* ROOT */

app.get("/", (req, res) => {
  res.send("SkillMatch Hub Backend Running...");
});

/* ================= ROUTES ================= */

/* Admin */

app.use("/api/admin", adminRoutes);
app.use("/api/admin/profile", adminProfileRoutes);

/* Dashboard */

app.use("/api/reports", reportRoutes);
app.use("/api/match", matchRoutes);
app.use("/api/dashboard", dashboardRoutes);

/* Worker + Business */

app.use("/api/worker", workerRoutes);
app.use("/api/business", businessRoutes);

/* Categories */

app.use("/api/categories", categoryRoutes);

/* Hiring */

app.use("/api/hire", hireRoutes);

/* Skill Tests */

app.use("/api/tests", skillTestRoutes);
app.use("/api/worker-tests", workerTestRoutes);

/* Jobs */

app.use("/api/jobs", jobRoutes);

/* Auth */

app.use("/api/auth", authRoutes);

/* Reviews */

app.use("/api/reviews", reviewRoutes);

/* Chat */

app.use("/api/chat", chatRoutes);

/* AI */

app.use("/api/ai", aiRoutes);

export default app;