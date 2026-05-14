import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profileRouter from "./profile";
import dashboardRouter from "./dashboard";
import assessmentsRouter from "./assessments";
import reportsRouter from "./reports";
import resumeRouter from "./resume";
import githubRouter from "./github";
import communicationRouter from "./communication";
import interviewsRouter from "./interviews";
import roadmapRouter from "./roadmap";
import skillsRouter from "./skills";
import jobsRouter from "./jobs";
import analyticsRouter from "./analytics";
import adminRouter from "./admin";
import notificationsRouter from "./notifications";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/profile", profileRouter);
router.use("/dashboard", dashboardRouter);
router.use("/assessments", assessmentsRouter);
router.use("/reports", reportsRouter);
router.use("/resume", resumeRouter);
router.use("/github", githubRouter);
router.use("/communication", communicationRouter);
router.use("/interviews", interviewsRouter);
router.use("/roadmap", roadmapRouter);
router.use("/skills", skillsRouter);
router.use("/jobs", jobsRouter);
router.use("/analytics", analyticsRouter);
router.use("/admin", adminRouter);
router.use("/notifications", notificationsRouter);

export default router;
