import { useState, useEffect } from "react";
import { WorkflowList } from "@/components/WorkflowList";
import { WorkflowViewer } from "@/components/WorkflowViewer";
import { Workflow } from "@shared/schema";
import { FileText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";

export default function Workflows() {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | undefined>();

  const { data: workflows = [], isLoading } = useQuery<Workflow[]>({
    queryKey: ["/api/workflows"],
  });

  // Auto-refresh workflows that are processing
  useEffect(() => {
    const processingWorkflows = workflows.filter((w) => w.status === "processing");
    if (processingWorkflows.length === 0) return;

    const interval = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
    }, 3000);

    return () => clearInterval(interval);
  }, [workflows]);

  const selectedWorkflow = workflows.find((w) => w.id === selectedWorkflowId);

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-6xl mx-auto p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2 flex items-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            All Workflows
          </h1>
          <p className="text-muted-foreground text-base">
            Browse and manage all captured workflows
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            {isLoading ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">Loading workflows...</p>
                </CardContent>
              </Card>
            ) : (
              <WorkflowList
                workflows={workflows}
                onSelectWorkflow={setSelectedWorkflowId}
                selectedWorkflowId={selectedWorkflowId}
              />
            )}
          </div>

          <div className="lg:col-span-2">
            {selectedWorkflow && <WorkflowViewer workflow={selectedWorkflow} />}
          </div>
        </div>
      </div>
    </div>
  );
}
