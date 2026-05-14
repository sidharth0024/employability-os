import { useGetSkillMap } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Target, Layers } from "lucide-react";
import { ResponsiveContainer, RadialBarChart, RadialBar, Legend, Tooltip } from "recharts";

export default function Skills() {
  const { data: skillMap, isLoading } = useGetSkillMap();

  if (isLoading) {
    return (
      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-[100px] w-full" />
        <Skeleton className="h-[500px] w-full" />
      </div>
    );
  }

  const sm = skillMap || {
    targetRole: "Frontend Engineer",
    overallGapScore: 24,
    skills: [
      { name: "React", currentLevel: 80, targetLevel: 90, category: "technical", status: "strong" },
      { name: "TypeScript", currentLevel: 65, targetLevel: 85, category: "technical", status: "improving" },
      { name: "System Design", currentLevel: 30, targetLevel: 70, category: "technical", status: "weak" },
      { name: "Verbal Comm.", currentLevel: 50, targetLevel: 80, category: "communication", status: "weak" },
      { name: "CI/CD", currentLevel: 20, targetLevel: 60, category: "tools", status: "missing" }
    ]
  };

  // Process data for Radial chart
  const chartData = sm.skills.map(s => ({
    name: s.name,
    score: (s.currentLevel / s.targetLevel) * 100, // percentage of target
    fill: s.status === 'strong' ? "hsl(var(--primary))" : 
          s.status === 'improving' ? "hsl(var(--chart-2))" : 
          s.status === 'weak' ? "hsl(var(--chart-3))" : "hsl(var(--destructive))"
  })).sort((a,b) => b.score - a.score);

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 mb-1">
            <Target className="h-8 w-8 text-primary" /> Skill Map
          </h1>
          <p className="text-muted-foreground">Gap analysis against {sm.targetRole} requirements.</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-destructive">{sm.overallGapScore}%</div>
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Overall Gap</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5"/> Target Acquisition</CardTitle>
            <CardDescription>Current proficiency vs required level</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" barSize={20} data={chartData}>
                <RadialBar
                  minAngle={15}
                  background={{ fill: "hsl(var(--muted))" }}
                  clockWise
                  dataKey="score"
                  cornerRadius={10}
                />
                <Tooltip 
                  formatter={(value) => [`${Math.round(value as number)}% of target`, "Progress"]}
                  contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Inventory</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {['technical', 'communication', 'tools'].map(cat => {
              const catSkills = sm.skills.filter(s => s.category === cat);
              if (catSkills.length === 0) return null;
              
              return (
                <div key={cat} className="space-y-3">
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{cat}</div>
                  <div className="space-y-3">
                    {catSkills.map((skill, i) => (
                      <div key={i} className="bg-muted/30 p-3 rounded-lg">
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-bold">{skill.name}</span>
                          <span className="text-muted-foreground text-xs">{skill.currentLevel} / {skill.targetLevel}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5">
                          <div 
                            className="h-1.5 rounded-full" 
                            style={{ 
                              width: `${(skill.currentLevel / skill.targetLevel) * 100}%`,
                              backgroundColor: skill.status === 'strong' ? "hsl(var(--primary))" : 
                                               skill.status === 'improving' ? "hsl(var(--chart-2))" : 
                                               skill.status === 'weak' ? "hsl(var(--chart-3))" : "hsl(var(--destructive))"
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}