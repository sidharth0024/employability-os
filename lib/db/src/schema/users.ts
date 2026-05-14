import { pgTable, serial, text, integer, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const experienceLevelEnum = pgEnum("experience_level", ["fresher", "junior", "mid", "senior"]);
export const userRoleEnum = pgEnum("user_role", ["user", "recruiter", "admin", "college"]);

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  avatarUrl: text("avatar_url"),
  degree: text("degree"),
  graduationYear: integer("graduation_year"),
  college: text("college"),
  preferredRole: text("preferred_role"),
  experienceLevel: experienceLevelEnum("experience_level").default("fresher"),
  portfolioUrl: text("portfolio_url"),
  githubConnected: boolean("github_connected").default(false),
  linkedinConnected: boolean("linkedin_connected").default(false),
  role: userRoleEnum("role").default("user"),
  onboardingComplete: boolean("onboarding_complete").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userPreferredCompaniesTable = pgTable("user_preferred_companies", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  company: text("company").notNull(),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({ id: true, createdAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;
