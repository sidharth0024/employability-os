import { pgTable, serial, integer, text, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const assessmentStatusEnum = pgEnum("assessment_status", ["draft", "in_progress", "submitted", "analyzed"]);

export const assessmentsTable = pgTable("assessments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  status: assessmentStatusEnum("status").default("draft"),
  targetRole: text("target_role"),
  resumeUploaded: boolean("resume_uploaded").default(false),
  githubConnected: boolean("github_connected").default(false),
  linkedinConnected: boolean("linkedin_connected").default(false),
  voiceRecorded: boolean("voice_recorded").default(false),
  questionsCompleted: boolean("questions_completed").default(false),
  reportId: integer("report_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertAssessmentSchema = createInsertSchema(assessmentsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessmentsTable.$inferSelect;
