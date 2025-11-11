import { Workflow } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { formatDistanceToNow } from "date-fns";
import { FileText, Clock } from "lucide-react";

interface WorkflowListProps {
  workflows: Workflow[];
  onSelectWorkflow: (workflowId: string) => void;
  selectedWorkflowId?: string;
}

export function WorkflowList({ workflows, onSelectWorkflow, selectedWorkflowId }: WorkflowListProps) {
  if (workflows.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
          <p className="text-lg font-medium">No workflows yet</p>
          <p className="text-sm mt-1">Generate your first workflow to get started</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4" data-testid="workflow-list">
      {workflows.map((workflow) => (
        <Card
          key={workflow.id}
          className={`cursor-pointer transition-all hover-elevate ${
            selectedWorkflowId === workflow.id ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => onSelectWorkflow(workflow.id)}
          data-testid={`workflow-card-${workflow.id}`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-4">
              <CardTitle className="text-base line-clamp-2 flex-1">
                {workflow.taskQuestion}
              </CardTitle>
              <StatusBadge status={workflow.status} />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <FileText className="h-3.5 w-3.5" />
                <span>{workflow.steps.length} steps</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{formatDistanceToNow(new Date(workflow.createdAt), { addSuffix: true })}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
