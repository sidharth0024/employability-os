import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, userPreferredCompaniesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const DEMO_USER_ID = 1;

router.get("/", async (req, res) => {
  try {
    const user = await db.query.usersTable.findFirst({
      where: eq(usersTable.id, DEMO_USER_ID),
    });
    if (!user) {
      return res.status(404).json({ error: "Profile not found" });
    }
    const companies = await db.query.userPreferredCompaniesTable.findMany({
      where: eq(userPreferredCompaniesTable.userId, DEMO_USER_ID),
    });
    return res.json({
      ...user,
      preferredCompanies: companies.map((c) => c.company),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get profile");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { preferredCompanies, ...rest } = req.body;
    const [user] = await db
      .insert(usersTable)
      .values({ ...rest, id: DEMO_USER_ID })
      .onConflictDoUpdate({ target: usersTable.id, set: rest })
      .returning();
    if (preferredCompanies?.length) {
      await db.delete(userPreferredCompaniesTable).where(eq(userPreferredCompaniesTable.userId, DEMO_USER_ID));
      await db.insert(userPreferredCompaniesTable).values(
        preferredCompanies.map((c: string) => ({ userId: DEMO_USER_ID, company: c }))
      );
    }
    return res.status(201).json({ ...user, preferredCompanies: preferredCompanies ?? [] });
  } catch (err) {
    req.log.error({ err }, "Failed to create profile");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/", async (req, res) => {
  try {
    const { preferredCompanies, ...rest } = req.body;
    const [user] = await db
      .update(usersTable)
      .set(rest)
      .where(eq(usersTable.id, DEMO_USER_ID))
      .returning();
    if (!user) return res.status(404).json({ error: "Profile not found" });
    if (preferredCompanies !== undefined) {
      await db.delete(userPreferredCompaniesTable).where(eq(userPreferredCompaniesTable.userId, DEMO_USER_ID));
      if (preferredCompanies.length) {
        await db.insert(userPreferredCompaniesTable).values(
          preferredCompanies.map((c: string) => ({ userId: DEMO_USER_ID, company: c }))
        );
      }
    }
    const companies = await db.query.userPreferredCompaniesTable.findMany({
      where: eq(userPreferredCompaniesTable.userId, DEMO_USER_ID),
    });
    return res.json({ ...user, preferredCompanies: companies.map((c) => c.company) });
  } catch (err) {
    req.log.error({ err }, "Failed to update profile");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
