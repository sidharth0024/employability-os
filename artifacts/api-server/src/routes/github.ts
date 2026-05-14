import { Router } from "express";
import { db } from "@workspace/db";
import { githubAnalysisTable, githubReposTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const analysis = await db.query.githubAnalysisTable.findFirst({
      where: eq(githubAnalysisTable.userId, DEMO_USER_ID),
      orderBy: [desc(githubAnalysisTable.createdAt)],
    });
    if (!analysis) return res.status(404).json({ error: "No GitHub analysis found" });
    return res.json(analysis);
  } catch (err) {
    req.log.error({ err }, "Failed to get GitHub analysis");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { username } = req.body;
    const heatmap = Array.from({ length: 52 }, (_, week) =>
      Array.from({ length: 7 }, (_, day) => ({
        date: new Date(Date.now() - (51 - week) * 7 * 86400000 + day * 86400000).toISOString().split("T")[0],
        count: Math.random() > 0.4 ? Math.floor(Math.random() * 8) : 0,
      }))
    ).flat();

    const [analysis] = await db
      .insert(githubAnalysisTable)
      .values({
        userId: DEMO_USER_ID,
        username,
        repoCount: 18,
        overallScore: 76,
        topLanguages: ["TypeScript", "JavaScript", "Python", "Go"],
        totalCommits: 847,
        deployedProjects: 4,
        streakDays: 23,
        activityLevel: "high",
        commitHeatmap: heatmap,
      })
      .returning();

    await db.insert(githubReposTable).values([
      {
        analysisId: analysis.id,
        name: "ecommerce-platform",
        description: "Full-stack e-commerce with React and Node.js",
        language: "TypeScript",
        stars: 34,
        forks: 7,
        isDeployed: true,
        complexityScore: 84,
        architectureScore: 78,
        documentationScore: 65,
        recruiterScore: 88,
        isOriginal: true,
        topics: ["react", "nodejs", "postgresql", "stripe"],
        strengths: ["Well-structured component hierarchy", "Payment integration", "Deployed and live"],
        improvements: ["Add unit tests", "Improve API documentation", "Add CI/CD pipeline"],
        codeMaturityLevel: "Senior",
      },
      {
        analysisId: analysis.id,
        name: "portfolio-v2",
        description: "Personal portfolio built with Next.js",
        language: "JavaScript",
        stars: 12,
        forks: 2,
        isDeployed: true,
        complexityScore: 55,
        architectureScore: 62,
        documentationScore: 80,
        recruiterScore: 71,
        isOriginal: true,
        topics: ["nextjs", "tailwind", "framer-motion"],
        strengths: ["Live deployment", "Good README", "Clean UI"],
        improvements: ["Add more projects", "Improve performance scores", "Add analytics"],
        codeMaturityLevel: "Mid",
      },
      {
        analysisId: analysis.id,
        name: "task-manager-api",
        description: "REST API for task management",
        language: "Python",
        stars: 8,
        forks: 1,
        isDeployed: false,
        complexityScore: 68,
        architectureScore: 71,
        documentationScore: 72,
        recruiterScore: 63,
        isOriginal: true,
        topics: ["python", "fastapi", "postgresql"],
        strengths: ["Clean REST design", "Database migrations", "Swagger docs"],
        improvements: ["Deploy to cloud", "Add authentication", "Write integration tests"],
        codeMaturityLevel: "Mid",
      },
    ]);

    return res.status(201).json(analysis);
  } catch (err) {
    req.log.error({ err }, "Failed to connect GitHub");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/repos", async (req, res) => {
  try {
    const analysis = await db.query.githubAnalysisTable.findFirst({
      where: eq(githubAnalysisTable.userId, DEMO_USER_ID),
    });
    if (!analysis) return res.json([]);
    const repos = await db.query.githubReposTable.findMany({
      where: eq(githubReposTable.analysisId, analysis.id),
    });
    return res.json(repos);
  } catch (err) {
    req.log.error({ err }, "Failed to list repos");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/repos/:repoId", async (req, res) => {
  try {
    const repoId = Number(req.params.repoId);
    const repo = await db.query.githubReposTable.findFirst({
      where: eq(githubReposTable.id, repoId),
    });
    if (!repo) return res.status(404).json({ error: "Repo not found" });
    return res.json(repo);
  } catch (err) {
    req.log.error({ err }, "Failed to get repo");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
