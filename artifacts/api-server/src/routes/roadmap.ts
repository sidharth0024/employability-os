import { Router } from "express";
import { db } from "@workspace/db";
import { careerRoadmapsTable, roadmapTasksTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const roadmap = await db.query.careerRoadmapsTable.findFirst({
      where: eq(careerRoadmapsTable.userId, DEMO_USER_ID),
    });
    if (!roadmap) return res.status(404).json({ error: "Roadmap not found" });

    const allTasks = await db.query.roadmapTasksTable.findMany({
      where: eq(roadmapTasksTable.userId, DEMO_USER_ID),
    });

    const weeks: Record<number, typeof allTasks> = {};
    for (const task of allTasks) {
      if (!weeks[task.weekNumber]) weeks[task.weekNumber] = [];
      weeks[task.weekNumber].push(task);
    }

    const weekTitles: Record<number, string> = {
      1: "Foundation — Resume & GitHub Cleanup",
      2: "Communication & Mock Interviews",
      3: "Deployment & Technical Depth",
      4: "Networking & Job Applications",
    };

    return res.json({
      ...roadmap,
      weeks: Object.entries(weeks).map(([week, tasks]) => ({
        weekNumber: Number(week),
        title: weekTitles[Number(week)] ?? `Week ${week}`,
        tasks,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get roadmap");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/tasks", async (req, res) => {
  try {
    const tasks = await db.query.roadmapTasksTable.findMany({
      where: eq(roadmapTasksTable.userId, DEMO_USER_ID),
    });
    return res.json(tasks);
  } catch (err) {
    req.log.error({ err }, "Failed to list tasks");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/tasks/:taskId", async (req, res) => {
  try {
    const taskId = Number(req.params.taskId);
    const [updated] = await db
      .update(roadmapTasksTable)
      .set({ completed: req.body.completed })
      .where(eq(roadmapTasksTable.id, taskId))
      .returning();
    if (!updated) return res.status(404).json({ error: "Task not found" });

    const allTasks = await db.query.roadmapTasksTable.findMany({
      where: eq(roadmapTasksTable.userId, DEMO_USER_ID),
    });
    const completed = allTasks.filter((t) => t.completed).length;
    const pct = Math.round((completed / allTasks.length) * 100);
    await db.update(careerRoadmapsTable).set({ completionPercentage: pct }).where(eq(careerRoadmapsTable.userId, DEMO_USER_ID));

    return res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to update task");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
