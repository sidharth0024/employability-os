import { pgTable, serial, integer, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const interviewModeEnum = pgEnum("interview_mode", ["hr", "technical", "startup", "aggressive"]);
export const interviewStatusEnum = pgEnum("interview_status", ["scheduled", "in_progress", "completed"]);
export const questionCategoryEnum = pgEnum("question_category", ["behavioral", "technical", "situational", "motivation"]);
export const questionDifficultyEnum = pgEnum("question_difficulty", ["easy", "medium", "hard"]);

export const interviewSessionsTable = pgTable("interview_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  mode: interviewModeEnum("mode").notNull(),
  status: interviewStatusEnum("status").default("scheduled"),
  targetRole: text("target_role"),
  overallScore: integer("overall_score"),
  fillerWordCount: integer("filler_word_count"),
  confidenceScore: integer("confidence_score"),
  technicalScore: integer("technical_score"),
  communicationScore: integer("communication_score"),
  feedback: text("feedback"),
  questionsAnswered: integer("questions_answered").notNull().default(0),
  totalQuestions: integer("total_questions").notNull().default(10),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

export const interviewQuestionsTable = pgTable("interview_questions", {
  id: serial("id").primaryKey(),
  sessionId: integer("session_id").notNull().references(() => interviewSessionsTable.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  category: questionCategoryEnum("category").notNull(),
  difficulty: questionDifficultyEnum("difficulty").notNull(),
  expectedAnswer: text("expected_answer"),
  orderIndex: integer("order_index").notNull().default(0),
});

export const insertInterviewSessionSchema = createInsertSchema(interviewSessionsTable).omit({ id: true, createdAt: true });
export type InsertInterviewSession = z.infer<typeof insertInterviewSessionSchema>;
export type InterviewSession = typeof interviewSessionsTable.$inferSelect;

export const insertInterviewQuestionSchema = createInsertSchema(interviewQuestionsTable).omit({ id: true });
export type InsertInterviewQuestion = z.infer<typeof insertInterviewQuestionSchema>;
export type InterviewQuestion = typeof interviewQuestionsTable.$inferSelect;
