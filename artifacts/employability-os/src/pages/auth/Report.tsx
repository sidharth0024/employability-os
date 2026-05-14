import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetLatestReport } from "@workspace/api-client-react";
import { AlertTriangle, CheckCircle2, Mic, FileText, Github, BarChart } from "lucide-react";
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

export default function Report() {
  const { data: report, isLoading } = useGetLatestReport();

  if (isLoading) {
    return (
      <div className="space-y-8 max-w-5xl mx-auto">
        <Skeleton className="h-[200px] w-full" />
        <Skeleton className="h-[150px] w-full" />
        <div className="grid md:grid-cols-2 gap-6">
          <Skeleton className="h-[200px]" />
          <Skeleton className="h-[200px]" />
        </div>
      </div>
    );
  }

  // Fallback data
  const r = report || {
    readinessScore: 74,
    readinessLevel: "Competitive",
    percentile: 71,
    targetRole: "Frontend Engineer",
    executiveSummary: "You possess a strong technical foundation in frontend development, but your presentation of these skills lacks depth. The ATS scan reveals significant keyword gaps for Senior roles, and your communication style during the pitch was hesitant. If interviewed today, you would likely fail the initial behavioral screen despite having the necessary technical competence.",
    strengths: [
      { title: "Code Complexity", description: "High complexity scores in React repos" },
      { title: "Deployment Track Record", description: "Multiple projects deployed to production" }
    ],
    weaknesses: [
      { title: "Resume Formatting", description: "Fails ATS parsing on multiple checks" },
      { title: "Filler Words", description: "Overuse of filler words in verbal communication" }
    ],
    skillGaps: [
      { skill: "React", current: 80, required: 90 },
      { skill: "System Design", current: 40, required: 70 },
      { skill: "Testing", current: 50, required: 80 }
    ],
    interviewFailureForecast: [
      { round: "HR Screen", risk: "high", reason: "Communication clarity and confidence issues" },
      { round: "Technical", risk: "low", reason: "Strong code quality signals" }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="text-center py-12 bg-sidebar border border-sidebar-border rounded-xl text-sidebar-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-600"></div>
        <div className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Readiness Level</div>
        <div className="text-8xl font-black mb-4 tracking-tighter">{r.readinessScore}</div>
        <div className="flex items-center justify-center gap-4">
          <Badge className="bg-primary hover:bg-primary text-primary-foreground text-lg px-4 py-1">
            {r.readinessLevel}
          </Badge>
          <span className="text-muted-foreground">Top {100 - r.percentile}% for {r.targetRole}</span>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" /> Executive Summary
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed bg-card border p-6 rounded-lg">
          {r.executiveSummary}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-green-500/20 bg-green-500/5">
          <CardHeader>
            <CardTitle className="text-green-500 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" /> Key Strengths
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {r.strengths?.map((s, i) => (
              <div key={i}>
                <div className="font-bold text-foreground">{s.title}</div>
                <div className="text-sm text-muted-foreground">{s.description}</div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" /> Critical Weaknesses
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {r.weaknesses?.map((w, i) => (
              <div key={i}>
                <div className="font-bold text-foreground">{w.title}</div>
                <div className="text-sm text-muted-foreground">{w.description}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="h-5 w-5 text-primary" /> Skill Gap Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart data={r.skillGaps} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis dataKey="skill" type="category" tick={{ fill: "hsl(var(--foreground))" }} width={100} />
              <Bar dataKey="current" fill="hsl(var(--primary))" name="Current Level" radius={[0, 4, 4, 0]} />
              <Bar dataKey="required" fill="hsl(var(--muted))" name="Required Level" radius={[0, 4, 4, 0]} />
            </RechartsBarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Interview Failure Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {r.interviewFailureForecast?.map((f, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 border rounded-lg bg-card">
                <div className="flex items-center gap-3">
                  <Badge variant={f.risk === 'high' ? 'destructive' : f.risk === 'medium' ? 'outline' : 'secondary'}>
                    {f.risk.toUpperCase()} RISK
                  </Badge>
                  <span className="font-bold">{f.round}</span>
                </div>
                <div className="text-sm text-muted-foreground">{f.reason}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}