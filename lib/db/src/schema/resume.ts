import { pgTable, serial, integer, text, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const resumeAnalysisTable = pgTable("resume_analysis", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  fileName: text("file_name").notNull(),
  overallScore: integer("overall_score").notNull().default(0),
  atsScore: integer("ats_score").notNull().default(0),
  recruiterReadabilityScore: integer("recruiter_readability_score").notNull().default(0),
  extractedSkills: jsonb("extracted_skills").default([]),
  extractedProjects: jsonb("extracted_projects").default([]),
  extractedCertifications: jsonb("extracted_certifications").default([]),
  issues: jsonb("issues").default([]),
  keywordsMissing: jsonb("keywords_missing").default([]),
  keywordsPresent: jsonb("keywords_present").default([]),
  improvementSuggestions: jsonb("improvement_suggestions").default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertResumeAnalysisSchema = createInsertSchema(resumeAnalysisTable).omit({ id: true, createdAt: true });
export type InsertResumeAnalysis = z.infer<typeof insertResumeAnalysisSchema>;
export type ResumeAnalysis = typeof resumeAnalysisTable.$inferSelect;
