import { Router } from "express";
import { db } from "@workspace/db";
import { assessmentsTable, reportsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const assessments = await db.query.assessmentsTable.findMany({
      where: eq(assessmentsTable.userId, DEMO_USER_ID),
      orderBy: [desc(assessmentsTable.createdAt)],
    });
    return res.json(assessments);
  } catch (err) {
    req.log.error({ err }, "Failed to list assessments");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { targetRole } = req.body;
    const [assessment] = await db
      .insert(assessmentsTable)
      .values({ userId: DEMO_USER_ID, targetRole, status: "draft" })
      .returning();
    return res.status(201).json(assessment);
  } catch (err) {
    req.log.error({ err }, "Failed to create assessment");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const assessment = await db.query.assessmentsTable.findFirst({
      where: eq(assessmentsTable.id, id),
    });
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });
    return res.json(assessment);
  } catch (err) {
    req.log.error({ err }, "Failed to get assessment");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [updated] = await db
      .update(assessmentsTable)
      .set({ ...req.body, updatedAt: new Date() })
      .where(eq(assessmentsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Assessment not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to update assessment");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/:id/submit", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [updated] = await db
      .update(assessmentsTable)
      .set({ status: "analyzed", updatedAt: new Date() })
      .where(eq(assessmentsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Assessment not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to submit assessment");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
