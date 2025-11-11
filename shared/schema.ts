import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const workflowStepSchema = z.object({
  stepNumber: z.number(),
  description: z.string(),
  screenshot: z.string(),
  url: z.string().optional(),
  timestamp: z.string(),
});

export const workflowSchema = z.object({
  id: z.string(),
  taskQuestion: z.string(),
  status: z.enum(["pending", "processing", "completed", "failed"]),
  steps: z.array(workflowStepSchema),
  createdAt: z.string(),
  completedAt: z.string().optional(),
  error: z.string().optional(),
});

export const taskRequestSchema = z.object({
  taskQuestion: z.string().min(5, "Task question must be at least 5 characters"),
  targetUrl: z.string().url("Must be a valid URL"),
  credentials: z.object({
    username: z.string().optional(),
    password: z.string().optional(),
  }).optional(),
});

export type WorkflowStep = z.infer<typeof workflowStepSchema>;
export type Workflow = z.infer<typeof workflowSchema>;
export type TaskRequest = z.infer<typeof taskRequestSchema>;
export type InsertTaskRequest = z.infer<typeof taskRequestSchema>;
