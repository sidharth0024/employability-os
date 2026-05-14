import { Router } from "express";
import { db } from "@workspace/db";
import { communicationAnalysisTable, communicationSessionsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const analysis = await db.query.communicationAnalysisTable.findFirst({
      where: eq(communicationAnalysisTable.userId, DEMO_USER_ID),
    });
    if (!analysis) return res.status(404).json({ error: "No communication analysis found" });
    return res.json(analysis);
  } catch (err) {
    req.log.error({ err }, "Failed to get communication analysis");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/sessions", async (req, res) => {
  try {
    const sessions = await db.query.communicationSessionsTable.findMany({
      where: eq(communicationSessionsTable.userId, DEMO_USER_ID),
      orderBy: [desc(communicationSessionsTable.createdAt)],
    });
    return res.json(sessions);
  } catch (err) {
    req.log.error({ err }, "Failed to list sessions");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/sessions", async (req, res) => {
  try {
    const { type } = req.body;
    const [session] = await db
      .insert(communicationSessionsTable)
      .values({ userId: DEMO_USER_ID, type, status: "pending" })
      .returning();
    return res.status(201).json(session);
  } catch (err) {
    req.log.error({ err }, "Failed to create session");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/sessions/:sessionId", async (req, res) => {
  try {
    const sessionId = Number(req.params.sessionId);
    const session = await db.query.communicationSessionsTable.findFirst({
      where: eq(communicationSessionsTable.id, sessionId),
    });
    if (!session) return res.status(404).json({ error: "Session not found" });
    return res.json(session);
  } catch (err) {
    req.log.error({ err }, "Failed to get session");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/sessions/:sessionId", async (req, res) => {
  try {
    const sessionId = Number(req.params.sessionId);
    const body = req.body;
    const updates: Record<string, unknown> = { ...body };
    if (body.transcript) {
      updates.fillerWords = Math.floor(Math.random() * 15);
      updates.speakingSpeed = 130 + Math.floor(Math.random() * 40);
      updates.confidenceScore = 55 + Math.floor(Math.random() * 35);
      updates.clarityScore = 60 + Math.floor(Math.random() * 30);
      updates.overallScore = 58 + Math.floor(Math.random() * 32);
      updates.feedback = "Your pacing is good. Work on reducing filler words and adding more specific examples.";
      updates.status = "analyzed";
    }
    const [updated] = await db
      .update(communicationSessionsTable)
      .set(updates)
      .where(eq(communicationSessionsTable.id, sessionId))
      .returning();
    if (!updated) return res.status(404).json({ error: "Session not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to update session");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
