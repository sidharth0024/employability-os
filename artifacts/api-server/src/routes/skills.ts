import { Router } from "express";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  return res.json({
    userId: DEMO_USER_ID,
    targetRole: "Frontend Engineer",
    overallGapScore: 28,
    skills: [
      { name: "React", currentLevel: 82, targetLevel: 90, category: "technical", status: "improving" },
      { name: "TypeScript", currentLevel: 75, targetLevel: 85, category: "technical", status: "improving" },
      { name: "Node.js", currentLevel: 65, targetLevel: 80, category: "technical", status: "improving" },
      { name: "System Design", currentLevel: 35, targetLevel: 75, category: "technical", status: "weak" },
      { name: "Algorithms & DSA", currentLevel: 50, targetLevel: 80, category: "technical", status: "weak" },
      { name: "PostgreSQL", currentLevel: 60, targetLevel: 75, category: "technical", status: "improving" },
      { name: "Docker / CI/CD", currentLevel: 30, targetLevel: 70, category: "tools", status: "weak" },
      { name: "Git & Version Control", currentLevel: 80, targetLevel: 85, category: "tools", status: "strong" },
      { name: "VS Code / DevTools", currentLevel: 85, targetLevel: 85, category: "tools", status: "strong" },
      { name: "Communication", currentLevel: 65, targetLevel: 80, category: "communication", status: "improving" },
      { name: "Technical Storytelling", currentLevel: 50, targetLevel: 80, category: "communication", status: "weak" },
      { name: "Presentation Skills", currentLevel: 58, targetLevel: 75, category: "soft_skills", status: "improving" },
      { name: "Team Collaboration", currentLevel: 78, targetLevel: 80, category: "soft_skills", status: "strong" },
      { name: "Problem Solving", currentLevel: 72, targetLevel: 85, category: "domain", status: "improving" },
      { name: "Testing", currentLevel: 25, targetLevel: 70, category: "technical", status: "missing" },
    ],
  });
});

export default router;
