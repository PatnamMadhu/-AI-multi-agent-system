import puppeteer, { Browser, Page } from "puppeteer";
import { generateTaskPlan, generateStepDescription, NavigationStep } from "./openai";
import { WorkflowStep } from "@shared/schema";

export class BrowserAutomation {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async initialize(): Promise<void> {
    // Try multiple ways to find Chromium
    let chromiumPath: string | undefined;

    if (process.env.PUPPETEER_EXECUTABLE_PATH) {
      chromiumPath = process.env.PUPPETEER_EXECUTABLE_PATH;
    } else {
      try {
        // Puppeteer's bundled Chromium path (works if not stripped in Nix)
        chromiumPath = puppeteer.executablePath();
      } catch {
        // Fallback for NixOS system Chromium
        chromiumPath = "/run/current-system/sw/bin/chromium";
      }
    }

    console.log(`Launching Chromium from: ${chromiumPath}`);

    this.browser = await puppeteer.launch({
      headless: true,
      executablePath: chromiumPath,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
        "--disable-software-rasterizer",
        "--disable-dev-tools",
      ],
    });

    this.page = await this.browser.newPage();
    await this.page.setViewport({ width: 1280, height: 720 });
  }

  async close(): Promise<void> {
    if (this.page) {
      await this.page.close();
      this.page = null;
    }
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  async captureScreenshot(): Promise<string> {
    if (!this.page) throw new Error("Browser not initialized");

    const screenshot = await this.page.screenshot({ type: "png" });
    return `data:image/png;base64,${screenshot.toString("base64")}`;
  }

  async getCurrentUrl(): Promise<string> {
    if (!this.page) throw new Error("Browser not initialized");
    return this.page.url();
  }

  async executeStep(step: NavigationStep, targetUrl?: string): Promise<void> {
    if (!this.page) throw new Error("Browser not initialized");

    try {
      switch (step.action) {
        case "navigate": {
          const urlToNavigate =
            step.value || step.url || step.selector || targetUrl || "";
          if (!urlToNavigate) throw new Error("Navigate action requires a URL");

          await this.page.goto(urlToNavigate, {
            waitUntil: "networkidle2",
            timeout: 30000,
          });
          break;
        }

        case "click":
          if (step.selector) {
            await this.page.waitForSelector(step.selector, { timeout: 10000 });
            await this.page.click(step.selector);
            await new Promise((r) => setTimeout(r, 1000));
          }
          break;

        case "type":
          if (step.selector && step.value) {
            await this.page.waitForSelector(step.selector, { timeout: 10000 });
            await this.page.type(step.selector, step.value);
            await new Promise((r) => setTimeout(r, 500));
          }
          break;

        case "wait": {
          const waitTime = step.value ? parseInt(step.value) : 2000;
          await new Promise((r) => setTimeout(r, waitTime));
          break;
        }

        case "scroll":
          await this.page.evaluate(() => {
            window.scrollBy(0, window.innerHeight);
          });
          await new Promise((r) => setTimeout(r, 500));
          break;

        default:
          console.warn(`Unknown action: ${step.action}`);
      }
    } catch (error) {
      console.error(`Error executing step: ${step.action}`, error);
      throw error;
    }
  }

  async executeWorkflow(
    taskQuestion: string,
    targetUrl: string,
    credentials?: { username?: string; password?: string }
  ): Promise<WorkflowStep[]> {
    await this.initialize();

    try {
      const plan = await generateTaskPlan(taskQuestion, targetUrl);
      const workflowSteps: WorkflowStep[] = [];
      let stepNumber = 1;

      // Initial navigation
      await this.page!.goto(targetUrl, {
        waitUntil: "networkidle2",
        timeout: 30000,
      });
      await new Promise((r) => setTimeout(r, 2000));

      // Capture initial state
      const initialScreenshot = await this.captureScreenshot();
      const initialUrl = await this.getCurrentUrl();
      const initialDescription = await generateStepDescription(
        stepNumber,
        "Initial page load",
        `Navigated to ${targetUrl}`,
        initialScreenshot
      );

      workflowSteps.push({
        stepNumber: stepNumber++,
        description: initialDescription,
        screenshot: initialScreenshot,
        url: initialUrl,
        timestamp: new Date().toISOString(),
      });

      // Execute plan steps
      for (const planStep of plan.steps) {
        try {
          await this.executeStep(planStep, targetUrl);

          if (planStep.shouldCapture) {
            const screenshot = await this.captureScreenshot();
            const currentUrl = await this.getCurrentUrl();
            const description = await generateStepDescription(
              stepNumber,
              planStep.action,
              planStep.description,
              screenshot
            );

            workflowSteps.push({
              stepNumber: stepNumber++,
              description,
              screenshot,
              url: currentUrl,
              timestamp: new Date().toISOString(),
            });
          }
        } catch (error) {
          console.error(`Failed to execute step: ${planStep.description}`, error);
          // Continue with remaining steps
        }
      }

      return workflowSteps;
    } finally {
      await this.close();
    }
  }
}
