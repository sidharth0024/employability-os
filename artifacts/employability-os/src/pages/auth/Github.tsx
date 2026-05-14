import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetGithubAnalysis, useListGithubRepos } from "@workspace/api-client-react";
import { Github as GitIcon, Star, GitFork, Activity, Code, Layers } from "lucide-react";

export default function Github() {
  const { data: analysis, isLoading: isLoadingAnalysis } = useGetGithubAnalysis();
  const { data: repos, isLoading: isLoadingRepos } = useListGithubRepos();

  if (isLoadingAnalysis || isLoadingRepos) {
    return (
      <div className="p-4 space-y-6">
        <Skeleton className="h-[100px] w-full" />
        <Skeleton className="h-[300px] w-full" />
      </div>
    );
  }

  const a = analysis || {
    repoCount: 14,
    totalCommits: 452,
    deployedProjects: 3,
    streakDays: 12,
    activityLevel: "high",
    overallScore: 82,
    topLanguages: ["TypeScript", "Python", "Rust"]
  };

  const r = repos || [
    { id: 1, name: "employability-os", language: "TypeScript", complexityScore: 85, architectureScore: 90, documentationScore: 70, recruiterScore: 88, isDeployed: true },
    { id: 2, name: "algo-tracker", language: "Python", complexityScore: 75, architectureScore: 60, documentationScore: 85, recruiterScore: 75, isDeployed: false },
    { id: 3, name: "rust-cli", language: "Rust", complexityScore: 90, architectureScore: 85, documentationScore: 60, recruiterScore: 80, isDeployed: true },
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <GitIcon className="h-8 w-8" /> GitHub Intelligence
        </h1>
        <div className="text-right">
          <div className="text-3xl font-black text-primary">{a.overallScore}</div>
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Score</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground font-medium mb-2">Repositories</div>
            <div className="text-3xl font-bold">{a.repoCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground font-medium mb-2">Total Commits</div>
            <div className="text-3xl font-bold">{a.totalCommits}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground font-medium mb-2">Deployed</div>
            <div className="text-3xl font-bold text-green-500">{a.deployedProjects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground font-medium mb-2">Longest Streak</div>
            <div className="text-3xl font-bold text-orange-500">{a.streakDays}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground font-medium mb-2">Activity Level</div>
            <div className="text-xl font-bold capitalize">{a.activityLevel}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Languages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {a.topLanguages?.map((lang, i) => (
              <Badge key={i} variant="secondary" className="px-3 py-1 text-sm">{lang}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Analyzed Repositories</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {r.map(repo => (
            <Card key={repo.id} className="cursor-pointer hover:border-primary transition-colors">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{repo.name}</h3>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{repo.language}</Badge>
                      {repo.isDeployed && <Badge className="bg-green-500 text-white text-xs">Deployed</Badge>}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-primary">{repo.recruiterScore}</div>
                </div>
                
                <div className="space-y-3 mt-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground flex items-center gap-1"><Code className="h-3 w-3"/> Complexity</span>
                      <span>{repo.complexityScore}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${repo.complexityScore}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground flex items-center gap-1"><Layers className="h-3 w-3"/> Architecture</span>
                      <span>{repo.architectureScore}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${repo.architectureScore}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground flex items-center gap-1"><FileText className="h-3 w-3"/> Documentation</span>
                      <span>{repo.documentationScore}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: `${repo.documentationScore}%` }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}