import { pgTable, serial, integer, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const sessionTypeEnum = pgEnum("session_type", ["intro", "project_explanation", "strengths_weaknesses", "leadership", "behavioral"]);
export const sessionStatusEnum = pgEnum("session_status", ["pending", "recorded", "analyzed"]);

export const communicationAnalysisTable = pgTable("communication_analysis", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  overallScore: integer("overall_score").notNull().default(0),
  fillerWordScore: integer("filler_word_score").notNull().default(0),
  paceScore: integer("pace_score").notNull().default(0),
  clarityScore: integer("clarity_score").notNull().default(0),
  confidenceScore: integer("confidence_score").notNull().default(0),
  storytellingScore: integer("storytelling_score").notNull().default(0),
  sessionCount: integer("session_count").notNull().default(0),
  lastSessionAt: timestamp("last_session_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const communicationSessionsTable = pgTable("communication_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  type: sessionTypeEnum("type").notNull(),
  status: sessionStatusEnum("status").default("pending"),
  transcript: text("transcript"),
  fillerWords: integer("filler_words"),
  speakingSpeed: integer("speaking_speed"),
  confidenceScore: integer("confidence_score"),
  clarityScore: integer("clarity_score"),
  overallScore: integer("overall_score"),
  feedback: text("feedback"),
  durationSeconds: integer("duration_seconds"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCommunicationAnalysisSchema = createInsertSchema(communicationAnalysisTable).omit({ id: true, createdAt: true });
export type InsertCommunicationAnalysis = z.infer<typeof insertCommunicationAnalysisSchema>;

export const insertCommunicationSessionSchema = createInsertSchema(communicationSessionsTable).omit({ id: true, createdAt: true });
export type InsertCommunicationSession = z.infer<typeof insertCommunicationSessionSchema>;
export type CommunicationSession = typeof communicationSessionsTable.$inferSelect;
