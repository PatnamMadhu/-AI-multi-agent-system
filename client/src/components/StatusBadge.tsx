import { Badge } from "@/components/ui/badge";
import { Workflow } from "@shared/schema";
import { Loader2, CheckCircle2, XCircle, Clock } from "lucide-react";

interface StatusBadgeProps {
  status: Workflow["status"];
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    pending: {
      icon: Clock,
      label: "Pending",
      variant: "secondary" as const,
    },
    processing: {
      icon: Loader2,
      label: "Processing",
      variant: "default" as const,
    },
    completed: {
      icon: CheckCircle2,
      label: "Completed",
      variant: "default" as const,
    },
    failed: {
      icon: XCircle,
      label: "Failed",
      variant: "destructive" as const,
    },
  };

  const { icon: Icon, label, variant } = config[status];

  return (
    <Badge variant={variant} className="gap-1.5" data-testid={`status-${status}`}>
      <Icon className={`h-3 w-3 ${status === "processing" ? "animate-spin" : ""}`} />
      {label}
    </Badge>
  );
}
