import { useListJobMatches } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Briefcase, MapPin, DollarSign, ExternalLink } from "lucide-react";

export default function Jobs() {
  const { data: jobs, isLoading } = useListJobMatches();

  if (isLoading) {
    return (
      <div className="p-4 space-y-4 max-w-5xl mx-auto">
        <Skeleton className="h-8 w-64 mb-6" />
        <Skeleton className="h-[150px] w-full" />
        <Skeleton className="h-[150px] w-full" />
      </div>
    );
  }

  const j = jobs || [
    { id: 1, title: "Frontend Engineer", company: "Stripe", location: "San Francisco (Remote)", salaryRange: "$140k - $180k", compatibilityScore: 85, interviewProbability: 70, matchedSkills: ["React", "TypeScript"], missingSkills: ["GraphQL"] },
    { id: 2, title: "Full Stack Developer", company: "Linear", location: "Remote", salaryRange: "$130k - $160k", compatibilityScore: 62, interviewProbability: 35, matchedSkills: ["React", "Node.js"], missingSkills: ["PostgreSQL", "Redis"] }
  ];

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
          <Briefcase className="h-8 w-8 text-primary" /> Job Matches
        </h1>
        <p className="text-muted-foreground">Opportunities filtered and scored against your Readiness Profile.</p>
      </div>

      <div className="grid gap-4">
        {j.map(job => (
          <Card key={job.id} className="hover:border-primary/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row justify-between gap-4 md:items-center">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xl">{job.title}</h3>
                    <span className="text-muted-foreground font-medium">at {job.company}</span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> {job.salaryRange}</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    {job.matchedSkills?.map((skill, i) => <Badge key={i} variant="secondary" className="text-xs bg-green-500/10 text-green-500 hover:bg-green-500/20">{skill}</Badge>)}
                    {job.missingSkills?.map((skill, i) => <Badge key={i} variant="outline" className="text-xs text-muted-foreground line-through">{skill}</Badge>)}
                  </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6">
                  <div className="text-center md:text-right mb-0 md:mb-4">
                    <div className="text-3xl font-black text-primary">{job.compatibilityScore}%</div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Match Score</div>
                  </div>
                  <Button size="sm" className="gap-2" data-testid={`button-apply-${job.id}`}>
                    Apply <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}