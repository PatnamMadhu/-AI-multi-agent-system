import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WorkflowStep } from "@shared/schema";
import { ExternalLink } from "lucide-react";

interface WorkflowStepCardProps {
  step: WorkflowStep;
}

export function WorkflowStepCard({ step }: WorkflowStepCardProps) {
  return (
    <Card className="overflow-hidden" data-testid={`step-card-${step.stepNumber}`}>
      <CardHeader className="p-0 relative">
        <Badge
          className="absolute top-4 left-4 z-10 h-8 w-8 rounded-full flex items-center justify-center p-0 text-base font-semibold"
          data-testid={`step-number-${step.stepNumber}`}
        >
          {step.stepNumber}
        </Badge>
        <div className="aspect-video bg-muted relative group">
          <img
            src={step.screenshot}
            alt={`Step ${step.stepNumber}: ${step.description}`}
            className="w-full h-full object-contain"
            data-testid={`step-screenshot-${step.stepNumber}`}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <p className="text-base leading-relaxed" data-testid={`step-description-${step.stepNumber}`}>
          {step.description}
        </p>
      </CardContent>
      {step.url && (
        <CardFooter className="px-6 pb-6 pt-0 flex items-center gap-2 text-sm text-muted-foreground">
          <ExternalLink className="h-3.5 w-3.5" />
          <a
            href={step.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors truncate"
            data-testid={`step-url-${step.stepNumber}`}
          >
            {step.url}
          </a>
        </CardFooter>
      )}
    </Card>
  );
}
