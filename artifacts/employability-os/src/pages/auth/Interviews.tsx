import { useListInterviews } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Zap, Briefcase, UserCog, PlayCircle } from "lucide-react";

export default function Interviews() {
  const { data: interviews, isLoading } = useListInterviews();

  const modes = [
    { id: "hr", title: "HR / Behavioral", icon: Users, desc: "Standard culture fit, teamwork, and behavioral questions.", color: "text-blue-500" },
    { id: "technical", title: "Technical Screen", icon: Code, desc: "System design, architecture, and language-specific trivia.", color: "text-green-500" },
    { id: "startup", title: "Startup Founder", icon: Zap, desc: "Fast-paced, product-focused, emphasis on autonomy.", color: "text-orange-500" },
    { id: "aggressive", title: "Stress Test", icon: UserCog, desc: "Aggressive questioning designed to test composure.", color: "text-destructive" }
  ];

  if (isLoading) {
    return (
      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-[200px] w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  const ivs = interviews || [
    { id: 1, mode: "technical", status: "completed", overallScore: 78, targetRole: "Frontend Engineer", createdAt: "2024-03-21T09:00:00Z" }
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
          <Briefcase className="h-8 w-8" /> Mock Interviews
        </h1>
        <p className="text-muted-foreground">Adaptive AI interviews tailored to your resume and target role.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modes.map(mode => (
          <Card key={mode.id} className="relative overflow-hidden group hover:border-primary transition-colors cursor-pointer" data-testid={`card-mode-${mode.id}`}>
            <CardContent className="p-6">
              <mode.icon className={`h-8 w-8 mb-4 ${mode.color}`} />
              <h3 className="font-bold mb-2">{mode.title}</h3>
              <p className="text-xs text-muted-foreground">{mode.desc}</p>
              <div className="mt-6 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Start Session <PlayCircle className="ml-1 h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4 pt-8 border-t">
        <h2 className="text-2xl font-bold">Interview History</h2>
        {ivs.length === 0 ? (
          <div className="p-12 border border-dashed rounded-lg text-center text-muted-foreground">
            No interviews completed yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {ivs.map(iv => (
              <Card key={iv.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className="uppercase text-[10px]">{iv.mode}</Badge>
                      <span className="text-xs text-muted-foreground">{new Date(iv.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="font-bold">{iv.targetRole}</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Score</div>
                      <div className="text-xl font-black">{iv.overallScore}</div>
                    </div>
                    <Button variant="outline" size="sm" data-testid={`button-review-iv-${iv.id}`}>Review Report</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Temporary icon definition for Code
function Code(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
}