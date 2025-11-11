import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskRequestSchema, type TaskRequest } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface TaskInputFormProps {
  onSubmit: (data: TaskRequest) => void;
  isLoading?: boolean;
}

export function TaskInputForm({ onSubmit, isLoading = false }: TaskInputFormProps) {
  const form = useForm<TaskRequest>({
    resolver: zodResolver(taskRequestSchema),
    defaultValues: {
      taskQuestion: "",
      targetUrl: "",
      credentials: {
        username: "",
        password: "",
      },
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          Generate Workflow
        </CardTitle>
        <CardDescription>
          Ask how to perform a task in any web application, and AI will navigate and capture the workflow
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="taskQuestion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Question</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder='e.g., "How do I create a project in Linear?" or "How do I filter a database in Notion?"'
                      className="min-h-24 resize-none"
                      data-testid="input-task-question"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Describe what you want to accomplish in the target application
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="targetUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Application URL</FormLabel>
                  <FormControl>
                    <Input
                      type="url"
                      placeholder="https://linear.app or https://notion.so"
                      data-testid="input-target-url"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    The web application where the task should be performed
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <div className="text-sm font-medium">Authentication (Optional)</div>
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="credentials.username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username / Email</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Optional"
                          data-testid="input-username"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="credentials.password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Optional"
                          data-testid="input-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
              data-testid="button-submit"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Workflow...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Workflow
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
