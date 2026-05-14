import { 
  useGetDashboardSummary, 
  useGetDashboardInsights 
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, Minus, AlertTriangle, TrendingUp } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: insights, isLoading: isLoadingInsights } = useGetDashboardInsights();

  if (isLoadingSummary || isLoadingInsights) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-[200px] w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-[120px]" />
          <Skeleton className="h-[120px]" />
          <Skeleton className="h-[120px]" />
        </div>
      </div>
    );
  }

  // Fallback data if API returns empty
  const s = summary || {
    readinessScore: 74,
    readinessLabel: "Competitive",
    hiringProbability: 68,
    marketReadiness: "Top 30%",
    percentile: 71,
    breakdown: {
      technicalSkills: { score: 85, trend: "up" },
      resumeStrength: { score: 92, trend: "up" },
      communication: { score: 60, trend: "down" },
      portfolioQuality: { score: 75, trend: "stable" },
      githubActivity: { score: 80, trend: "up" },
      professionalPresence: { score: 55, trend: "down" }
    },
    radarData: [
      { skill: "Technical", score: 85, fullMark: 100 },
      { skill: "Resume", score: 92, fullMark: 100 },
      { skill: "Comm.", score: 60, fullMark: 100 },
      { skill: "Portfolio", score: 75, fullMark: 100 },
      { skill: "GitHub", score: 80, fullMark: 100 },
      { skill: "Presence", score: 55, fullMark: 100 },
    ],
    interviewRisks: ["Weak system design explanation", "Too many filler words"]
  };

  const i = insights || {
    strongestSkill: "Frontend Development",
    biggestWeakness: "Verbal Communication",
    criticalRisk: "Resume missing key ATS keywords",
    nextAction: "Complete a mock behavioral interview"
  };

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === "up") return <ArrowUpRight className="h-4 w-4 text-green-500" />;
    if (trend === "down") return <ArrowDownRight className="h-4 w-4 text-destructive" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="flex-1 bg-sidebar border-sidebar-border relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <TrendingUp className="h-32 w-32" />
          </div>
          <CardHeader>
            <CardTitle className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div>
              <div className="text-6xl font-black mb-2">{s.readinessScore}</div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                  {s.readinessLabel}
                </Badge>
                <span className="text-sm text-muted-foreground">Top {100 - s.percentile}% of applicants</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-500">{s.hiringProbability}%</div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Hiring Prob.</div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:w-[400px]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold">Quick Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground">Strongest Signal</span>
              <span className="text-sm font-medium">{i.strongestSkill}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground">Critical Risk</span>
              <span className="text-sm font-medium text-destructive flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" /> {i.criticalRisk}
              </span>
            </div>
            <div className="pt-2 border-t">
              <span className="text-xs text-muted-foreground block mb-1">Recommended Action</span>
              <span className="text-sm font-medium text-primary">{i.nextAction}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Object.entries(s.breakdown).map(([key, data]: [string, any]) => (
          <Card key={key}>
            <CardContent className="p-4 flex flex-col justify-between h-full min-h-[100px]">
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </div>
              <div className="flex items-end justify-between">
                <div className="text-2xl font-bold">{data.score}</div>
                <TrendIcon trend={data.trend} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Competency Radar</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={s.radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interview Risk Forecast</CardTitle>
            <CardDescription>Likely points of failure based on your current profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {s.interviewRisks?.map((risk: string, i: number) => (
                <div key={i} className="flex gap-3 p-3 rounded-md bg-destructive/10 border border-destructive/20 text-destructive-foreground">
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-medium">{risk}</span>
                </div>
              ))}
              {(!s.interviewRisks || s.interviewRisks.length === 0) && (
                <div className="text-sm text-muted-foreground p-4 text-center border rounded-md border-dashed">
                  No critical risks detected. Maintain your current trajectory.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}