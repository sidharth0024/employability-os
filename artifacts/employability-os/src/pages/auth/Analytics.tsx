import { useGetAnalyticsOverview } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3, TrendingUp, Users, GitCommit } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";

export default function Analytics() {
  const { data: analytics, isLoading } = useGetAnalyticsOverview();

  if (isLoading) {
    return (
      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-8 w-64 mb-6" />
        <div className="grid grid-cols-4 gap-4 mb-8">
          <Skeleton className="h-[100px]" /><Skeleton className="h-[100px]" />
          <Skeleton className="h-[100px]" /><Skeleton className="h-[100px]" />
        </div>
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  const a = analytics || {
    totalAssessments: 12,
    totalInterviews: 5,
    avgReadinessScore: 74,
    communicationImprovement: 15,
    topSkillGains: ["React", "System Design"]
  };

  // Mock trend data
  const trendData = [
    { month: "Jan", score: 45 },
    { month: "Feb", score: 52 },
    { month: "Mar", score: 68 },
    { month: "Apr", score: 74 },
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
          <BarChart3 className="h-8 w-8 text-primary" /> Deep Analytics
        </h1>
        <p className="text-muted-foreground">Track your employability growth over time.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <TrendingUp className="h-5 w-5 text-muted-foreground mb-4" />
            <div className="text-3xl font-bold">{a.avgReadinessScore}</div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Avg Score</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <Users className="h-5 w-5 text-muted-foreground mb-4" />
            <div className="text-3xl font-bold">{a.totalInterviews}</div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Interviews</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <GitCommit className="h-5 w-5 text-muted-foreground mb-4" />
            <div className="text-3xl font-bold text-green-500">+{a.communicationImprovement}%</div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Comm. Growth</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="h-5 w-5 text-muted-foreground mb-4" />
            <div className="text-lg font-bold truncate">{a.topSkillGains?.[0] || "None"}</div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Top Skill Gain</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Readiness Trajectory</CardTitle>
        </CardHeader>
        <CardContent className="h-[400px] pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
                itemStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--background))", strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}