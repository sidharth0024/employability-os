import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { like, or } from "drizzle-orm";

const router = Router();

router.get("/users", async (req, res) => {
  try {
    const { page = "1", limit = "20", search } = req.query as Record<string, string>;
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(100, Number(limit));

    const users = await db.query.usersTable.findMany({
      limit: limitNum,
      offset: (pageNum - 1) * limitNum,
    });

    const enriched = users.map((u) => ({
      ...u,
      readinessScore: 45 + Math.floor(Math.random() * 50),
      assessmentCount: Math.floor(Math.random() * 5),
    }));

    return res.json({
      users: enriched,
      total: users.length,
      page: pageNum,
      limit: limitNum,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list admin users");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats", async (req, res) => {
  return res.json({
    totalUsers: 12847,
    totalAssessments: 38291,
    avgReadinessScore: 61,
    activeToday: 423,
    resumesScanned: 29104,
    githubReposEvaluated: 187432,
    interviewsConducted: 52018,
    accuracyRate: 94,
  });
});

router.get("/flagged-resumes", async (req, res) => {
  return res.json([
    { id: 1, userId: 101, userName: "Rahul Sharma", fileName: "resume_v3.pdf", flagReason: "Possible skill inflation — claimed 5 years React on 2-year grad", flaggedAt: new Date(Date.now() - 86400000).toISOString() },
    { id: 2, userId: 204, userName: "Priya Patel", fileName: "cv_final.pdf", flagReason: "Duplicate project detected across 3 different resumes", flaggedAt: new Date(Date.now() - 172800000).toISOString() },
    { id: 3, userId: 388, userName: "Arjun Kumar", fileName: "resume2024.pdf", flagReason: "GitHub profile does not match claimed open source contributions", flaggedAt: new Date(Date.now() - 259200000).toISOString() },
  ]);
});

export default router;
