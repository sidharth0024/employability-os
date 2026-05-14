import { useGetRoadmap, useUpdateRoadmapTask } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Map, CheckCircle2, Circle } from "lucide-react";

export default function Roadmap() {
  const { data: roadmap, isLoading } = useGetRoadmap();
  const updateTask = useUpdateRoadmapTask();

  if (isLoading) {
    return (
      <div className="p-4 space-y-6 max-w-4xl mx-auto">
        <Skeleton className="h-[100px] w-full" />
        <Skeleton className="h-[300px] w-full" />
      </div>
    );
  }

  const rm = roadmap || {
    targetRole: "Frontend Engineer",
    currentWeek: 2,
    totalWeeks: 8,
    completionPercentage: 15,
    weeks: [
      {
        weekNumber: 1,
        title: "Foundation & Cleanup",
        tasks: [
          { id: 1, title: "Rewrite Resume using AI feedback", completed: true, category: "resume" },
          { id: 2, title: "Archive inactive GitHub repos", completed: true, category: "github" }
        ]
      },
      {
        weekNumber: 2,
        title: "Communication Core",
        tasks: [
          { id: 3, title: "Record baseline 'Tell me about yourself'", completed: false, category: "communication" },
          { id: 4, title: "Reduce filler words below 5/min", completed: false, category: "communication" }
        ]
      }
    ]
  };

  const handleTaskToggle = (taskId: number, completed: boolean) => {
    updateTask.mutate({ id: taskId, data: { completed } });
  };

  return (
    <div className="p-4 max-w-4xl mx-auto space-y-8 pb-12">
      <div className="bg-sidebar border-sidebar-border border rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 mb-2 text-sidebar-foreground">
            <Map className="h-8 w-8 text-primary" /> Career Roadmap
          </h1>
          <p className="text-muted-foreground">Path to {rm.targetRole}. Week {rm.currentWeek} of {rm.totalWeeks}.</p>
        </div>
        <div className="w-full md:w-1/3">
          <div className="flex justify-between text-sm mb-2 text-sidebar-foreground font-bold">
            <span>Overall Progress</span>
            <span>{rm.completionPercentage}%</span>
          </div>
          <Progress value={rm.completionPercentage} className="h-2 bg-sidebar-accent" />
        </div>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {rm.weeks.map(week => (
          <div key={week.weekNumber} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-muted text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              {week.weekNumber < (rm.currentWeek || 0) ? <CheckCircle2 className="h-5 w-5 text-primary" /> : <span className="text-xs font-bold">W{week.weekNumber}</span>}
            </div>
            
            <Card className={`w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ${week.weekNumber === rm.currentWeek ? 'border-primary shadow-sm' : ''}`}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{week.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {week.tasks.map(task => (
                  <div key={task.id} className="flex items-start gap-3">
                    <Checkbox 
                      id={`task-${task.id}`} 
                      checked={task.completed} 
                      onCheckedChange={(c) => handleTaskToggle(task.id, c as boolean)}
                      className="mt-1"
                      data-testid={`checkbox-task-${task.id}`}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label 
                        htmlFor={`task-${task.id}`} 
                        className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${task.completed ? 'line-through text-muted-foreground' : ''}`}
                      >
                        {task.title}
                      </label>
                      <Badge variant="outline" className="w-fit text-[10px] px-1 py-0 uppercase tracking-wider">{task.category}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}