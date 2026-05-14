import { pgTable, serial, integer, text, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";
import { assessmentsTable } from "./assessments";

export const reportsTable = pgTable("reports", {
  id: serial("id").primaryKey(),
  assessmentId: integer("assessment_id").notNull().references(() => assessmentsTable.id, { onDelete: "cascade" }),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  readinessScore: integer("readiness_score").notNull(),
  readinessLevel: text("readiness_level").notNull(),
  percentile: integer("percentile").notNull(),
  targetRole: text("target_role").notNull(),
  executiveSummary: text("executive_summary").notNull(),
  strengths: jsonb("strengths").default([]),
  weaknesses: jsonb("weaknesses").default([]),
  interviewFailureForecast: jsonb("interview_failure_forecast").default([]),
  skillGaps: jsonb("skill_gaps").default([]),
  communicationMetrics: jsonb("communication_metrics").default({}),
  resumeFindings: jsonb("resume_findings").default([]),
  githubHighlights: jsonb("github_highlights").default([]),
  improvementTasks: jsonb("improvement_tasks").default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertReportSchema = createInsertSchema(reportsTable).omit({ id: true, createdAt: true });
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Report = typeof reportsTable.$inferSelect;
