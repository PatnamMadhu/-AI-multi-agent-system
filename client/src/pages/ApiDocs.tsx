import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Code2 } from "lucide-react";

export default function ApiDocs() {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            API Documentation
          </h1>
          <p className="text-muted-foreground text-base">
            Learn how to integrate the AI Web Automation API into your applications
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code2 className="h-5 w-5" />
              Generate Workflow
            </CardTitle>
            <CardDescription>
              POST /api/workflows/generate
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Request Body</h3>
              <pre className="bg-muted p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`{
  "taskQuestion": "How do I create a project in Linear?",
  "targetUrl": "https://linear.app",
  "credentials": {
    "username": "optional@email.com",
    "password": "optional"
  }
}`}
              </pre>
            </div>

            <div>
              <h3 className="font-medium mb-2">Response</h3>
              <pre className="bg-muted p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`{
  "id": "workflow-123",
  "taskQuestion": "How do I create a project in Linear?",
  "status": "completed",
  "steps": [
    {
      "stepNumber": 1,
      "description": "Navigate to Linear dashboard",
      "screenshot": "data:image/png;base64,...",
      "url": "https://linear.app/dashboard",
      "timestamp": "2025-01-15T10:30:00Z"
    }
  ],
  "createdAt": "2025-01-15T10:30:00Z",
  "completedAt": "2025-01-15T10:31:00Z"
}`}
              </pre>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code2 className="h-5 w-5" />
              Get Workflow
            </CardTitle>
            <CardDescription>
              GET /api/workflows/:id
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Retrieve a specific workflow by ID. Returns the same structure as the generate endpoint.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
