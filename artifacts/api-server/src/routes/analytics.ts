import { Router } from "express";

const router = Router();

router.get("/readiness-history", async (req, res) => {
  const now = Date.now();
  const points = Array.from({ length: 12 }, (_, i) => ({
    date: new Date(now - (11 - i) * 7 * 86400000).toISOString().split("T")[0],
    score: 42 + Math.round(i * 2.7 + Math.random() * 6 - 3),
  }));
  return res.json(points);
});

router.get("/skill-progress", async (req, res) => {
  const skills = ["React", "Communication", "DSA", "System Design"];
  const now = Date.now();
  const points = skills.flatMap((skill, si) =>
    Array.from({ length: 6 }, (_, i) => ({
      date: new Date(now - (5 - i) * 14 * 86400000).toISOString().split("T")[0],
      skill,
      score: 35 + si * 12 + i * 5 + Math.floor(Math.random() * 5),
    }))
  );
  return res.json(points);
});

router.get("/overview", async (req, res) => {
  return res.json({
    totalAssessments: 3,
    totalInterviews: 5,
    avgReadinessScore: 74,
    communicationImprovement: 12,
    githubActivityTrend: "improving",
    topSkillGains: ["React", "TypeScript", "Communication"],
  });
});

export default router;
