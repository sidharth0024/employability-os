import { pgTable, serial, integer, text, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const taskCategoryEnum = pgEnum("task_category", ["resume", "github", "communication", "interview", "skills", "deployment", "networking"]);
export const taskPriorityEnum = pgEnum("task_priority", ["low", "medium", "high"]);

export const careerRoadmapsTable = pgTable("career_roadmaps", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  targetRole: text("target_role").notNull(),
  currentWeek: integer("current_week").notNull().default(1),
  totalWeeks: integer("total_weeks").notNull().default(8),
  completionPercentage: integer("completion_percentage").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const roadmapTasksTable = pgTable("roadmap_tasks", {
  id: serial("id").primaryKey(),
  roadmapId: integer("roadmap_id").notNull().references(() => careerRoadmapsTable.id, { onDelete: "cascade" }),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  category: taskCategoryEnum("category").notNull(),
  priority: taskPriorityEnum("priority").default("medium"),
  completed: boolean("completed").notNull().default(false),
  dueDate: text("due_date"),
  weekNumber: integer("week_number").notNull().default(1),
});

export const insertCareerRoadmapSchema = createInsertSchema(careerRoadmapsTable).omit({ id: true, createdAt: true });
export type InsertCareerRoadmap = z.infer<typeof insertCareerRoadmapSchema>;
export type CareerRoadmap = typeof careerRoadmapsTable.$inferSelect;

export const insertRoadmapTaskSchema = createInsertSchema(roadmapTasksTable).omit({ id: true });
export type InsertRoadmapTask = z.infer<typeof insertRoadmapTaskSchema>;
export type RoadmapTask = typeof roadmapTasksTable.$inferSelect;
