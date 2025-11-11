import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface NavigationStep {
  action: string;
  selector?: string;
  value?: string;
  url?: string;
  description: string;
  shouldCapture: boolean;
}

export interface TaskPlan {
  steps: NavigationStep[];
  estimatedDuration: number;
}

export async function generateTaskPlan(
  taskQuestion: string,
  targetUrl: string
): Promise<TaskPlan> {
  const prompt = `You are an expert at web automation. Given a task question and target URL, generate a step-by-step plan for navigating a web application.

Task: ${taskQuestion}
Target URL: ${targetUrl}

Generate a detailed navigation plan with specific actions. Each step should include:
- action: One of "navigate", "click", "type", "wait", "scroll"
- selector: CSS selector (for click and type actions)
- value: Input value (for type actions) or URL (for navigate actions)
- description: Human-readable description of what this step does
- shouldCapture: Whether to capture a screenshot after this step (capture for important UI states)

For navigate actions, put the URL in the "value" field.
Be specific about selectors when possible, but use common patterns like:
- "button:contains('Create')" for buttons with text
- "[data-testid='submit']" for test IDs
- "#login-form input[type='email']" for form fields

Return JSON in this format:
{
  "steps": [
    {
      "action": "navigate",
      "value": "${targetUrl}",
      "description": "Navigate to the application",
      "shouldCapture": true
    },
    {
      "action": "click",
      "selector": "button[aria-label='Create Project']",
      "description": "Click the Create Project button",
      "shouldCapture": true
    },
    {
      "action": "type",
      "selector": "input[name='projectName']",
      "value": "New Project",
      "description": "Enter project name in the form field",
      "shouldCapture": false
    },
    {
      "action": "click",
      "selector": "button[type='submit']",
      "description": "Submit the form",
      "shouldCapture": true
    }
  ],
  "estimatedDuration": 30
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "system",
        content: "You are an expert at web automation and generating detailed navigation plans for browser automation tasks. Always return valid JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    response_format: { type: "json_object" },
    max_completion_tokens: 4096,
  });

  const result = JSON.parse(response.choices[0].message.content || "{}");
  return result as TaskPlan;
}

export async function generateStepDescription(
  stepNumber: number,
  action: string,
  context: string,
  screenshotBase64: string
): Promise<string> {
  const prompt = `You are documenting a web application workflow. Based on the action performed and the screenshot, write a clear, concise description of this step.

Step Number: ${stepNumber}
Action Performed: ${action}
Context: ${context}

Write a single sentence describing what the user sees and what action they should take. Be specific and actionable.`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: prompt,
          },
          {
            type: "image_url",
            image_url: {
              url: screenshotBase64,
            },
          },
        ],
      },
    ],
    max_completion_tokens: 256,
  });

  return response.choices[0].message.content || action;
}
