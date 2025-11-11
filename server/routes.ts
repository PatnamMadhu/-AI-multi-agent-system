import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { taskRequestSchema, type Workflow } from "@shared/schema";
import { BrowserAutomation } from "./services/automation";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate a new workflow
  app.post("/api/workflows/generate", async (req, res) => {
    try {
      const validatedData = taskRequestSchema.parse(req.body);
      
      // Create initial workflow
      const workflowId = randomUUID();
      const workflow: Workflow = {
        id: workflowId,
        taskQuestion: validatedData.taskQuestion,
        status: "processing",
        steps: [],
        createdAt: new Date().toISOString(),
      };

      await storage.createWorkflow(workflow);

      // Return immediately with processing status
      res.json(workflow);

      // Execute workflow in background
      (async () => {
        try {
          const automation = new BrowserAutomation();
          const steps = await automation.executeWorkflow(
            validatedData.taskQuestion,
            validatedData.targetUrl,
            validatedData.credentials
          );

          await storage.updateWorkflow(workflowId, {
            status: "completed",
            steps: steps,
            completedAt: new Date().toISOString(),
          });
        } catch (error) {
          console.error("Workflow execution error:", error);
          await storage.updateWorkflow(workflowId, {
            status: "failed",
            error: error instanceof Error ? error.message : "Unknown error occurred",
          });
        }
      })();
    } catch (error) {
      console.error("Validation error:", error);
      res.status(400).json({ 
        error: "Invalid request data",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get a specific workflow
  app.get("/api/workflows/:id", async (req, res) => {
    try {
      const workflow = await storage.getWorkflow(req.params.id);
      
      if (!workflow) {
        return res.status(404).json({ error: "Workflow not found" });
      }

      res.json(workflow);
    } catch (error) {
      console.error("Get workflow error:", error);
      res.status(500).json({ error: "Failed to retrieve workflow" });
    }
  });

  // Get all workflows
  app.get("/api/workflows", async (req, res) => {
    try {
      const workflows = await storage.getAllWorkflows();
      res.json(workflows);
    } catch (error) {
      console.error("Get all workflows error:", error);
      res.status(500).json({ error: "Failed to retrieve workflows" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
