# AI Web Automation - Workflow Capture System

## Project Overview
An AI-powered service that receives task questions from Agent A, autonomously navigates web applications using browser automation, and returns annotated screenshot workflows. Built with React, Express, Puppeteer, and OpenAI GPT-5.

## Purpose
This system solves the challenge of capturing UI workflows that span across states without URLs (modals, dropdowns, dynamic forms). It's designed to be generalizable - working with any web application and any type of task request.

## Architecture

### Frontend (React + TypeScript)
- **Dashboard Page**: Main interface with task input form and workflow viewer
- **Workflows Page**: Browse all captured workflows
- **API Docs Page**: Integration documentation
- **Settings Page**: Configuration (placeholder for future features)

### Backend (Express + TypeScript)
- **Browser Automation**: Puppeteer for headless Chrome navigation
- **AI Integration**: OpenAI GPT-5 for task interpretation and step generation
- **Screenshot Capture**: Automatic capture at key UI states
- **API Endpoints**:
  - `POST /api/workflows/generate` - Generate new workflow from task question
  - `GET /api/workflows/:id` - Retrieve specific workflow
  - `GET /api/workflows` - List all workflows

### Data Model
```typescript
interface Workflow {
  id: string;
  taskQuestion: string;
  status: "pending" | "processing" | "completed" | "failed";
  steps: WorkflowStep[];
  createdAt: string;
  completedAt?: string;
  error?: string;
}

interface WorkflowStep {
  stepNumber: number;
  description: string;
  screenshot: string; // base64 encoded
  url?: string;
  timestamp: string;
}
```

## Recent Changes
- **2025-01-15**: Initial project setup with complete frontend implementation
  - Created all React components with Linear-inspired design
  - Implemented sidebar navigation with dark mode support
  - Built task input form with validation
  - Created workflow viewer with timeline display
  - Configured Inter font for UI, JetBrains Mono for code

## User Preferences
- Design system: Linear-inspired technical interface
- Typography: Inter (primary), JetBrains Mono (code/technical)
- Color scheme: Professional blue primary (#4B9EFF), neutral grays
- Layout: Sidebar navigation, desktop-optimized
- Interactions: Minimal, purposeful animations only

## Project Structure
```
client/
  src/
    components/
      - AppSidebar.tsx (Navigation sidebar)
      - StatusBadge.tsx (Workflow status indicator)
      - TaskInputForm.tsx (Main task input interface)
      - ThemeToggle.tsx (Dark/light mode toggle)
      - WorkflowList.tsx (List of workflows)
      - WorkflowStepCard.tsx (Individual step card)
      - WorkflowTimeline.tsx (Vertical timeline of steps)
      - WorkflowViewer.tsx (Complete workflow display)
    pages/
      - Dashboard.tsx (Main page)
      - Workflows.tsx (All workflows)
      - ApiDocs.tsx (API documentation)
      - Settings.tsx (Configuration)
    
server/
  - routes.ts (API endpoints - to be implemented)
  - storage.ts (In-memory storage - to be updated)
  services/
    - openai.ts (OpenAI integration - to be created)
    - automation.ts (Puppeteer automation - to be created)

shared/
  - schema.ts (Shared types and validation)
```

## Dependencies
- **Frontend**: React, Wouter, TanStack Query, Shadcn UI, Tailwind CSS, date-fns
- **Backend**: Express, Puppeteer, OpenAI SDK, Zod
- **Shared**: Drizzle ORM (schemas), Zod (validation)

## Environment Variables
- `OPENAI_API_KEY`: OpenAI API key for GPT-5 access
- `SESSION_SECRET`: Session management secret

## Next Steps
1. Implement backend automation engine with Puppeteer
2. Create OpenAI service for task interpretation
3. Build API endpoints for workflow generation
4. Connect frontend to backend with React Query
5. Test complete user journey from task input to workflow display
