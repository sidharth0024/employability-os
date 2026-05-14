import { pgTable, serial, integer, text, timestamp, pgEnum, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const jobTypeEnum = pgEnum("job_type", ["full_time", "part_time", "contract", "internship"]);

export const jobMatchesTable = pgTable("job_matches", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  salaryRange: text("salary_range"),
  compatibilityScore: integer("compatibility_score").notNull().default(0),
  interviewProbability: integer("interview_probability").notNull().default(0),
  requiredSkills: jsonb("required_skills").default([]),
  missingSkills: jsonb("missing_skills").default([]),
  matchedSkills: jsonb("matched_skills").default([]),
  jobType: jobTypeEnum("job_type").notNull().default("full_time"),
  experienceRequired: text("experience_required").notNull().default("0-2 years"),
  postedAt: timestamp("posted_at").defaultNow().notNull(),
});

export const insertJobMatchSchema = createInsertSchema(jobMatchesTable).omit({ id: true });
export type InsertJobMatch = z.infer<typeof insertJobMatchSchema>;
export type JobMatch = typeof jobMatchesTable.$inferSelect;
