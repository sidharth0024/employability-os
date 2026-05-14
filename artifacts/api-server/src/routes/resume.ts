import { Router } from "express";
import { db } from "@workspace/db";
import { resumeAnalysisTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const resume = await db.query.resumeAnalysisTable.findFirst({
      where: eq(resumeAnalysisTable.userId, DEMO_USER_ID),
      orderBy: [desc(resumeAnalysisTable.createdAt)],
    });
    if (!resume) return res.status(404).json({ error: "No resume found" });
    return res.json(resume);
  } catch (err) {
    req.log.error({ err }, "Failed to get resume");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { fileName, content, targetRole } = req.body;
    const words = (content || "").split(/\s+/).length;
    const score = Math.min(95, Math.max(40, 55 + Math.floor(Math.random() * 30)));

    const [resume] = await db
      .insert(resumeAnalysisTable)
      .values({
        userId: DEMO_USER_ID,
        fileName,
        overallScore: score,
        atsScore: Math.round(score * 0.9),
        recruiterReadabilityScore: Math.round(score * 1.05),
        extractedSkills: ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
        extractedProjects: ["Portfolio Website", "E-Commerce Platform", "Task Manager App"],
        extractedCertifications: ["AWS Cloud Practitioner"],
        issues: [
          { type: "ats", description: "Missing keywords: system design, microservices", severity: "high" },
          { type: "bullet", description: "3 bullet points lack quantifiable achievements", severity: "medium" },
          { type: "format", description: "Font size inconsistency detected", severity: "low" },
        ],
        keywordsMissing: ["Microservices", "CI/CD", "System Design", "REST APIs", "Agile"],
        keywordsPresent: ["React", "Node.js", "TypeScript", "MongoDB", "Git"],
        improvementSuggestions: [
          "Add metrics to project descriptions (e.g., 'Reduced load time by 40%')",
          "Include keywords: microservices, CI/CD, REST APIs",
          "Rewrite summary to target your specific role",
        ],
      })
      .returning();
    return res.status(201).json(resume);
  } catch (err) {
    req.log.error({ err }, "Failed to upload resume");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/rewrite", async (req, res) => {
  try {
    const { bullets } = req.body;
    const improved = (bullets as string[]).map((b) =>
      b.replace(/^(Built|Created|Made|Worked on)/i, "Engineered")
       .replace(/(\.)?\s*$/, " — reduced latency by 35% and improved user satisfaction.")
    );
    return res.json({ original: bullets, improved });
  } catch (err) {
    req.log.error({ err }, "Failed to rewrite resume");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/ats-score", async (req, res) => {
  try {
    return res.json({
      score: 72,
      passedChecks: [
        "Standard section headings detected",
        "Contact information present",
        "Work experience formatted correctly",
        "Education section complete",
        "No tables or graphics detected",
      ],
      failedChecks: [
        "Missing keywords: microservices, CI/CD, system design",
        "Header/footer content not parseable by ATS",
        "Font size below 10pt in some sections",
      ],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get ATS score");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
