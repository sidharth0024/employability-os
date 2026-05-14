import { Router } from "express";
import { db } from "@workspace/db";
import { reportsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const reports = await db.query.reportsTable.findMany({
      where: eq(reportsTable.userId, DEMO_USER_ID),
      orderBy: [desc(reportsTable.createdAt)],
    });
    return res.json(reports);
  } catch (err) {
    req.log.error({ err }, "Failed to list reports");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/latest", async (req, res) => {
  try {
    const report = await db.query.reportsTable.findFirst({
      where: eq(reportsTable.userId, DEMO_USER_ID),
      orderBy: [desc(reportsTable.createdAt)],
    });
    if (!report) return res.status(404).json({ error: "No report found" });
    return res.json(report);
  } catch (err) {
    req.log.error({ err }, "Failed to get latest report");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const report = await db.query.reportsTable.findFirst({
      where: eq(reportsTable.id, id),
    });
    if (!report) return res.status(404).json({ error: "Report not found" });
    return res.json(report);
  } catch (err) {
    req.log.error({ err }, "Failed to get report");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
