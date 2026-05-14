import { useGetResume, useGetAtsScore } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, CheckCircle2, AlertTriangle, AlertCircle, Wand2 } from "lucide-react";

export default function Resume() {
  const { data: resume, isLoading: isLoadingResume } = useGetResume();
  const { data: ats, isLoading: isLoadingAts } = useGetAtsScore();

  if (isLoadingResume || isLoadingAts) {
    return (
      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-8 w-64 mb-6" />
        <div className="grid lg:grid-cols-3 gap-6">
          <Skeleton className="h-[600px] lg:col-span-1" />
          <Skeleton className="h-[600px] lg:col-span-2" />
        </div>
      </div>
    );
  }

  const r = resume || {
    fileName: "john_doe_resume_2024.pdf",
    overallScore: 68,
    issues: [
      { type: "format", severity: "high", description: "Missing clear contact information section" },
      { type: "bullet", severity: "medium", description: "Bullet points lack measurable impact" },
      { type: "keyword", severity: "low", description: "Missing standard industry terms" }
    ],
    keywordsMissing: ["GraphQL", "CI/CD", "Agile", "REST APIs"],
    extractedSkills: ["React", "TypeScript", "Node.js"]
  };

  const a = ats || {
    score: 65,
    passedChecks: ["Standard PDF format", "No complex tables", "Standard fonts used"],
    failedChecks: ["Missing explicit education dates", "Unparsable project URLs"]
  };

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <FileText className="h-8 w-8" /> Resume Intelligence
          </h1>
          <p className="text-muted-foreground mt-1">Analyzing {r.fileName}</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" data-testid="button-upload-new">Upload New Revision</Button>
          <Button data-testid="button-auto-rewrite" className="gap-2">
            <Wand2 className="h-4 w-4" /> Auto-Rewrite
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Score & Overview */}
        <div className="space-y-6">
          <Card className="bg-sidebar border-sidebar-border relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full"></div>
            <CardContent className="pt-6">
              <div className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-2">Overall Quality</div>
              <div className="text-6xl font-black text-foreground mb-4">{r.overallScore}</div>
              <div className="w-full bg-muted rounded-full h-2 mb-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: `${r.overallScore}%` }}></div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Your resume lacks sufficient impact metrics and fails several critical ATS parsing checks.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Extracted Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {r.extractedSkills?.map((skill, i) => (
                  <Badge key={i} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-destructive">Missing Critical Keywords</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {r.keywordsMissing?.map((kw, i) => (
                  <Badge key={i} variant="outline" className="text-destructive border-destructive/30 bg-destructive/10">{kw}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center & Right Column - Deep Dive */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" /> ATS Simulation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold mb-4">{a.score}/100</div>
                <div className="space-y-2">
                  <div className="text-sm font-bold text-muted-foreground uppercase">Passed Checks</div>
                  {a.passedChecks?.map((check, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 pt-4 border-t">
                  <div className="text-sm font-bold text-muted-foreground uppercase">Failed Checks</div>
                  {a.failedChecks?.map((check, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-destructive">
                      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" /> Content Issues
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {r.issues?.map((issue, i) => (
                  <div key={i} className="p-3 border rounded-lg bg-card flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={issue.severity === 'high' ? 'destructive' : issue.severity === 'medium' ? 'default' : 'secondary'} className="text-[10px] px-1.5 py-0">
                        {issue.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs font-bold text-muted-foreground uppercase">{issue.type}</span>
                    </div>
                    <p className="text-sm">{issue.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AI Content Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="grid sm:grid-cols-2 divide-x border-b bg-muted/50">
                  <div className="p-3 text-xs font-bold text-muted-foreground uppercase">Original Bullet</div>
                  <div className="p-3 text-xs font-bold text-muted-foreground uppercase text-primary">AI Improved</div>
                </div>
                <div className="grid sm:grid-cols-2 divide-x">
                  <div className="p-4 text-sm text-muted-foreground">Built a new dashboard feature using React and Redux for state management.</div>
                  <div className="p-4 text-sm font-medium">Architected and deployed a real-time analytics dashboard using React and Redux, reducing data retrieval latency by 40% for 10,000+ daily active users.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}