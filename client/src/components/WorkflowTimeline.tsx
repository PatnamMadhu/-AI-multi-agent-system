import { Workflow } from "@shared/schema";
import { WorkflowStepCard } from "./WorkflowStepCard";

interface WorkflowTimelineProps {
  workflow: Workflow;
}

export function WorkflowTimeline({ workflow }: WorkflowTimelineProps) {
  if (workflow.steps.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground" data-testid="workflow-empty">
        <p className="text-lg">No steps captured yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-8" data-testid="workflow-timeline">
      {workflow.steps.map((step) => (
        <div key={step.stepNumber} className="relative">
          {step.stepNumber < workflow.steps.length && (
            <div className="absolute left-8 top-full h-8 w-0.5 bg-border -translate-x-1/2" />
          )}
          <WorkflowStepCard step={step} />
        </div>
      ))}
    </div>
  );
}
