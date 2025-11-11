import { Workflow } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { WorkflowTimeline } from "./WorkflowTimeline";
import { Download, Share2, RotateCcw } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface WorkflowViewerProps {
  workflow: Workflow;
  onRegenerate?: () => void;
}

export function WorkflowViewer({ workflow, onRegenerate }: WorkflowViewerProps) {
  const handleDownload = () => {
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `workflow-${workflow.id}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: workflow.taskQuestion,
          text: `Workflow with ${workflow.steps.length} steps`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <StatusBadge status={workflow.status} />
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(workflow.createdAt), { addSuffix: true })}
                </span>
              </div>
              <CardTitle className="text-2xl">{workflow.taskQuestion}</CardTitle>
              <CardDescription className="mt-2">
                {workflow.steps.length} steps captured
                {workflow.completedAt && ` • Completed ${formatDistanceToNow(new Date(workflow.completedAt), { addSuffix: true })}`}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleDownload}
                data-testid="button-download"
              >
                <Download className="h-4 w-4" />
              </Button>
              {typeof navigator !== 'undefined' && navigator.share && (
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleShare}
                  data-testid="button-share"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              )}
              {onRegenerate && workflow.status !== "processing" && (
                <Button
                  variant="outline"
                  onClick={onRegenerate}
                  data-testid="button-regenerate"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Regenerate
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        {workflow.error && (
          <CardContent className="pt-0">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-sm text-destructive">
              <p className="font-medium mb-1">Error occurred:</p>
              <p>{workflow.error}</p>
            </div>
          </CardContent>
        )}
      </Card>

      <WorkflowTimeline workflow={workflow} />
    </div>
  );
}
