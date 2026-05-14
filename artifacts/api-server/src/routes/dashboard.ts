import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, reportsTable, communicationAnalysisTable, githubAnalysisTable, resumeAnalysisTable, notificationsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/summary", async (req, res) => {
  try {
    const latestReport = await db.query.reportsTable.findFirst({
      where: eq(reportsTable.userId, DEMO_USER_ID),
      orderBy: [desc(reportsTable.createdAt)],
    });

    if (!latestReport) {
      return res.json({
        readinessScore: 0,
        readinessLabel: "Not Assessed",
        hiringProbability: 0,
        marketReadiness: "Unknown",
        percentile: 0,
        lastUpdated: new Date().toISOString(),
        breakdown: {
          technicalSkills: { score: 0, trend: "stable" },
          resumeStrength: { score: 0, trend: "stable" },
          communication: { score: 0, trend: "stable" },
          portfolioQuality: { score: 0, trend: "stable" },
          githubActivity: { score: 0, trend: "stable" },
          professionalPresence: { score: 0, trend: "stable" },
        },
        radarData: [],
        interviewRisks: [],
      });
    }

    const score = latestReport.readinessScore;
    return res.json({
      readinessScore: score,
      readinessLabel: latestReport.readinessLevel,
      hiringProbability: Math.min(95, Math.round(score * 1.1)),
      marketReadiness: score >= 75 ? "Ready" : score >= 50 ? "Near Ready" : "Needs Work",
      percentile: latestReport.percentile,
      lastUpdated: latestReport.createdAt.toISOString(),
      breakdown: {
        technicalSkills: { score: Math.round(score * 0.95), trend: "up" },
        resumeStrength: { score: Math.round(score * 0.85), trend: "up" },
        communication: { score: Math.round(score * 0.78), trend: "stable" },
        portfolioQuality: { score: Math.round(score * 0.72), trend: "up" },
        githubActivity: { score: Math.round(score * 0.88), trend: "up" },
        professionalPresence: { score: Math.round(score * 0.65), trend: "down" },
      },
      radarData: [
        { skill: "React / Frontend", score: 82, fullMark: 100 },
        { skill: "APIs & Backend", score: 68, fullMark: 100 },
        { skill: "DSA", score: 55, fullMark: 100 },
        { skill: "Communication", score: 70, fullMark: 100 },
        { skill: "Deployment", score: 60, fullMark: 100 },
        { skill: "Problem Solving", score: 75, fullMark: 100 },
      ],
      interviewRisks: (latestReport.interviewFailureForecast as Array<{ reason: string }> | null)?.map((f) => f.reason) ?? [],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard summary");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/insights", async (req, res) => {
  try {
    return res.json({
      strongestSkill: "Frontend Development",
      biggestWeakness: "System Design & Architecture",
      criticalRisk: "Cannot explain projects technically",
      nextAction: "Record a 60-second project walkthrough",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get insights");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/activity", async (req, res) => {
  try {
    return res.json([
      { id: 1, type: "assessment", message: "Completed full AI assessment", timestamp: new Date(Date.now() - 3600000).toISOString() },
      { id: 2, type: "resume", message: "Resume analyzed — ATS score: 72/100", timestamp: new Date(Date.now() - 7200000).toISOString() },
      { id: 3, type: "github", message: "GitHub connected — 18 repositories analyzed", timestamp: new Date(Date.now() - 86400000).toISOString() },
      { id: 4, type: "communication", message: "Intro session recorded — confidence score 68", timestamp: new Date(Date.now() - 172800000).toISOString() },
      { id: 5, type: "interview", message: "HR mock interview completed — score 71/100", timestamp: new Date(Date.now() - 259200000).toISOString() },
    ]);
  } catch (err) {
    req.log.error({ err }, "Failed to get activity");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
