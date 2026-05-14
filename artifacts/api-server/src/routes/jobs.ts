import { Router } from "express";
import { db } from "@workspace/db";
import { jobMatchesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const jobs = await db.query.jobMatchesTable.findMany({
      where: eq(jobMatchesTable.userId, DEMO_USER_ID),
    });
    return res.json(jobs);
  } catch (err) {
    req.log.error({ err }, "Failed to list jobs");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const job = await db.query.jobMatchesTable.findFirst({
      where: eq(jobMatchesTable.id, id),
    });
    if (!job) return res.status(404).json({ error: "Job not found" });
    return res.json(job);
  } catch (err) {
    req.log.error({ err }, "Failed to get job");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
