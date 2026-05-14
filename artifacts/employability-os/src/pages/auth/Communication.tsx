import { useListCommunicationSessions } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Mic, Play, Clock, Activity } from "lucide-react";

export default function Communication() {
  const { data: sessions, isLoading } = useListCommunicationSessions();

  const practiceModes = [
    { type: "intro", title: "Tell me about yourself", desc: "The standard 60-second elevator pitch." },
    { type: "project_explanation", title: "Project Walkthrough", desc: "Explain your most complex project clearly." },
    { type: "strengths_weaknesses", title: "Strengths & Weaknesses", desc: "Handle the classic behavioral question." },
    { type: "leadership", title: "Leadership Example", desc: "Describe a time you led a team or initiative." }
  ];

  if (isLoading) {
    return (
      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-[200px] w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  const s = sessions || [
    { id: 1, type: "intro", status: "analyzed", overallScore: 65, durationSeconds: 58, createdAt: "2024-03-20T10:00:00Z", feedback: "Good pacing, but reliance on filler words 'like' and 'um' reduced clarity." },
    { id: 2, type: "project_explanation", status: "analyzed", overallScore: 82, durationSeconds: 124, createdAt: "2024-03-18T14:30:00Z", feedback: "Strong technical clarity. Good use of the STAR method." }
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
          <Mic className="h-8 w-8" /> Communication Lab
        </h1>
        <p className="text-muted-foreground">Train your verbal delivery. AI analyzes your pacing, clarity, and confidence.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Start Practice</CardTitle>
              <CardDescription>Select a prompt to begin recording</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {practiceModes.map((mode, i) => (
                <div key={i} className="p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors group">
                  <div className="font-bold text-sm group-hover:text-primary transition-colors">{mode.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{mode.desc}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold">Past Sessions</h2>
          {s.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
                <Mic className="h-12 w-12 mb-4 opacity-20" />
                <p>No sessions recorded yet.</p>
                <p className="text-sm">Select a practice prompt to start your first session.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {s.map((session) => (
                <Card key={session.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="uppercase text-[10px] tracking-wider">
                            {session.type.replace('_', ' ')}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {Math.floor(session.durationSeconds! / 60)}:{(session.durationSeconds! % 60).toString().padStart(2, '0')}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg">Session #{session.id}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-primary">{session.overallScore}</div>
                        <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Score</div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-muted/50 rounded-md text-sm mb-4">
                      {session.feedback}
                    </div>

                    <div className="flex items-center gap-4">
                      <Button variant="outline" size="sm" className="gap-2" data-testid={`button-review-${session.id}`}>
                        <Play className="h-4 w-4" /> Review Audio
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" data-testid={`button-metrics-${session.id}`}>
                        <Activity className="h-4 w-4" /> Detailed Metrics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}