import { pgTable, serial, integer, text, timestamp, jsonb, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const activityLevelEnum = pgEnum("activity_level", ["inactive", "low", "moderate", "high", "very_high"]);

export const githubAnalysisTable = pgTable("github_analysis", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  username: text("username").notNull(),
  repoCount: integer("repo_count").notNull().default(0),
  overallScore: integer("overall_score").notNull().default(0),
  topLanguages: jsonb("top_languages").default([]),
  totalCommits: integer("total_commits").notNull().default(0),
  deployedProjects: integer("deployed_projects").notNull().default(0),
  streakDays: integer("streak_days").notNull().default(0),
  activityLevel: activityLevelEnum("activity_level").default("moderate"),
  commitHeatmap: jsonb("commit_heatmap").default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const githubReposTable = pgTable("github_repos", {
  id: serial("id").primaryKey(),
  analysisId: integer("analysis_id").notNull().references(() => githubAnalysisTable.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  language: text("language").notNull().default("Unknown"),
  stars: integer("stars").notNull().default(0),
  forks: integer("forks").notNull().default(0),
  isDeployed: boolean("is_deployed").notNull().default(false),
  complexityScore: integer("complexity_score").notNull().default(0),
  architectureScore: integer("architecture_score").notNull().default(0),
  documentationScore: integer("documentation_score").notNull().default(0),
  recruiterScore: integer("recruiter_score").notNull().default(0),
  isOriginal: boolean("is_original").notNull().default(true),
  topics: jsonb("topics").default([]),
  strengths: jsonb("strengths").default([]),
  improvements: jsonb("improvements").default([]),
  codeMaturityLevel: text("code_maturity_level"),
});

export const insertGithubAnalysisSchema = createInsertSchema(githubAnalysisTable).omit({ id: true, createdAt: true });
export type InsertGithubAnalysis = z.infer<typeof insertGithubAnalysisSchema>;
export type GithubAnalysis = typeof githubAnalysisTable.$inferSelect;

export const insertGithubRepoSchema = createInsertSchema(githubReposTable).omit({ id: true });
export type InsertGithubRepo = z.infer<typeof insertGithubRepoSchema>;
export type GithubRepo = typeof githubReposTable.$inferSelect;
