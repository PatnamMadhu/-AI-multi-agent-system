import { useState, useEffect } from "react";
import { TaskInputForm } from "@/components/TaskInputForm";
import { WorkflowList } from "@/components/WorkflowList";
import { WorkflowViewer } from "@/components/WorkflowViewer";
import { TaskRequest, Workflow } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | undefined>();
  const { toast } = useToast();

  const { data: workflows = [], isLoading } = useQuery<Workflow[]>({
    queryKey: ["/api/workflows"],
  });

  const generateMutation = useMutation({
    mutationFn: async (data: TaskRequest): Promise<Workflow> => {
      const response = await apiRequest("POST", "/api/workflows/generate", data);
      return response as unknown as Workflow;
    },
    onSuccess: (workflow: Workflow) => {
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
      setSelectedWorkflowId(workflow.id);
      toast({
        title: "Workflow Started",
        description: "Your workflow is being processed. This may take a minute.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate workflow",
        variant: "destructive",
      });
    },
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

  const handleSubmit = (data: TaskRequest) => {
    generateMutation.mutate(data);
  };

  const selectedWorkflow = workflows.find((w) => w.id === selectedWorkflowId);

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-6xl mx-auto p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2 flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            AI Web Automation
          </h1>
          <p className="text-muted-foreground text-base">
            Automatically navigate web applications and capture screenshot workflows with AI-powered step descriptions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <TaskInputForm 
              onSubmit={handleSubmit} 
              isLoading={generateMutation.isPending}
            />

            <div>
              <h2 className="text-lg font-medium mb-4">Recent Workflows</h2>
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
          </div>

          <div>
            {selectedWorkflow ? (
              <WorkflowViewer workflow={selectedWorkflow} />
            ) : (
              <Card className="h-full min-h-96">
                <CardContent className="h-full flex items-center justify-center text-center p-12">
                  <div className="text-muted-foreground">
                    <Sparkles className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">No workflow selected</p>
                    <p className="text-sm mt-2">
                      Generate a workflow or select one from the list to view details
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
