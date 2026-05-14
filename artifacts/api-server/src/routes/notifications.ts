import { Router } from "express";
import { db } from "@workspace/db";
import { notificationsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();
const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const notifications = await db.query.notificationsTable.findMany({
      where: eq(notificationsTable.userId, DEMO_USER_ID),
      orderBy: [desc(notificationsTable.createdAt)],
    });
    return res.json(notifications);
  } catch (err) {
    req.log.error({ err }, "Failed to list notifications");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/:id/read", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [updated] = await db
      .update(notificationsTable)
      .set({ read: true })
      .where(eq(notificationsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Notification not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to mark notification read");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
