import { Router } from "express";
import { db } from "@workspace/db";
import { interviewSessionsTable, interviewQuestionsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

const QUESTION_BANKS: Record<string, Array<{ text: string; category: "behavioral" | "technical" | "situational" | "motivation"; difficulty: "easy" | "medium" | "hard" }>> = {
  hr: [
    { text: "Tell me about yourself.", category: "behavioral", difficulty: "easy" },
    { text: "Why are you interested in this role?", category: "motivation", difficulty: "easy" },
    { text: "Describe a time you faced a major challenge and how you handled it.", category: "behavioral", difficulty: "medium" },
    { text: "What is your biggest professional weakness?", category: "behavioral", difficulty: "medium" },
    { text: "Where do you see yourself in 5 years?", category: "motivation", difficulty: "easy" },
    { text: "Describe a situation where you had to work with a difficult team member.", category: "situational", difficulty: "medium" },
    { text: "Tell me about a project you're proud of.", category: "behavioral", difficulty: "medium" },
    { text: "How do you prioritize tasks when you have multiple deadlines?", category: "situational", difficulty: "medium" },
    { text: "Why should we hire you over other candidates?", category: "motivation", difficulty: "hard" },
    { text: "What motivates you to do your best work?", category: "motivation", difficulty: "easy" },
  ],
  technical: [
    { text: "Explain the difference between SQL and NoSQL databases.", category: "technical", difficulty: "medium" },
    { text: "What is the time complexity of binary search?", category: "technical", difficulty: "easy" },
    { text: "Design a URL shortening service like bit.ly.", category: "technical", difficulty: "hard" },
    { text: "What is the difference between REST and GraphQL?", category: "technical", difficulty: "medium" },
    { text: "Explain how React's virtual DOM works.", category: "technical", difficulty: "medium" },
    { text: "What are SOLID principles?", category: "technical", difficulty: "medium" },
    { text: "How would you handle race conditions in a distributed system?", category: "technical", difficulty: "hard" },
    { text: "Explain the concept of database indexing.", category: "technical", difficulty: "medium" },
    { text: "What is the difference between authentication and authorization?", category: "technical", difficulty: "easy" },
    { text: "Describe how you would optimize a slow API endpoint.", category: "technical", difficulty: "hard" },
  ],
  startup: [
    { text: "What's a product you think is broken and how would you fix it?", category: "situational", difficulty: "hard" },
    { text: "How do you handle ambiguity when requirements aren't clear?", category: "behavioral", difficulty: "medium" },
    { text: "Tell me about a side project you built entirely on your own.", category: "behavioral", difficulty: "medium" },
    { text: "If you had to ship a feature in 48 hours, how would you approach it?", category: "situational", difficulty: "hard" },
    { text: "What startup products do you admire and why?", category: "motivation", difficulty: "easy" },
    { text: "How do you stay up-to-date with the latest technology?", category: "behavioral", difficulty: "easy" },
    { text: "Describe a time you made a mistake and what you learned from it.", category: "behavioral", difficulty: "medium" },
    { text: "Why do you want to work at a startup over a large company?", category: "motivation", difficulty: "easy" },
    { text: "What metrics would you track for a new feature?", category: "technical", difficulty: "medium" },
    { text: "How do you balance speed and code quality?", category: "situational", difficulty: "hard" },
  ],
  aggressive: [
    { text: "Your GitHub shows only 18 repos. That's not a lot for 2 years of experience. Explain.", category: "behavioral", difficulty: "hard" },
    { text: "I've interviewed 50 candidates this week. Why are you the best?", category: "behavioral", difficulty: "hard" },
    { text: "Walk me through a project that completely failed. What did you do wrong?", category: "behavioral", difficulty: "hard" },
    { text: "Your resume mentions React expertise. Implement a custom hook for API calls right now.", category: "technical", difficulty: "hard" },
    { text: "What do you think your current salary expectations say about your confidence level?", category: "motivation", difficulty: "hard" },
    { text: "Name one technology you claim to know that you're actually weak in.", category: "behavioral", difficulty: "hard" },
    { text: "You've had 3 internships. Why haven't you converted to full-time?", category: "situational", difficulty: "hard" },
    { text: "How would you rate yourself on system design from 1-10? Now prove it.", category: "technical", difficulty: "hard" },
    { text: "A senior engineer says your code is unreadable. How do you respond?", category: "situational", difficulty: "hard" },
    { text: "Our team works 60+ hours a week during product launches. Is that a problem for you?", category: "situational", difficulty: "hard" },
  ],
};

router.get("/", async (req, res) => {
  try {
    const interviews = await db.query.interviewSessionsTable.findMany({
      where: eq(interviewSessionsTable.userId, DEMO_USER_ID),
      orderBy: [desc(interviewSessionsTable.createdAt)],
    });
    return res.json(interviews);
  } catch (err) {
    req.log.error({ err }, "Failed to list interviews");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { mode, targetRole } = req.body;
    const [session] = await db
      .insert(interviewSessionsTable)
      .values({
        userId: DEMO_USER_ID,
        mode,
        targetRole,
        status: "scheduled",
        totalQuestions: 10,
        questionsAnswered: 0,
      })
      .returning();

    const questions = QUESTION_BANKS[mode] ?? QUESTION_BANKS.hr;
    await db.insert(interviewQuestionsTable).values(
      questions.map((q, i) => ({ ...q, sessionId: session.id, orderIndex: i }))
    );

    return res.status(201).json(session);
  } catch (err) {
    req.log.error({ err }, "Failed to create interview");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const interview = await db.query.interviewSessionsTable.findFirst({
      where: eq(interviewSessionsTable.id, id),
    });
    if (!interview) return res.status(404).json({ error: "Interview not found" });
    return res.json(interview);
  } catch (err) {
    req.log.error({ err }, "Failed to get interview");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const updates: Record<string, unknown> = { ...req.body };
    if (req.body.status === "completed") {
      updates.completedAt = new Date();
    }
    const [updated] = await db
      .update(interviewSessionsTable)
      .set(updates)
      .where(eq(interviewSessionsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Interview not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to update interview");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id/questions", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const questions = await db.query.interviewQuestionsTable.findMany({
      where: eq(interviewQuestionsTable.sessionId, id),
    });
    return res.json(questions);
  } catch (err) {
    req.log.error({ err }, "Failed to get questions");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
