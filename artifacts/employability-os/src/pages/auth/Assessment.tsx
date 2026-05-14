import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Github, Linkedin, Mic, Play } from "lucide-react";
import { useListAssessments, useCreateAssessment } from "@workspace/api-client-react";

export default function Assessment() {
  const { data: assessments, isLoading } = useListAssessments();
  const createAssessment = useCreateAssessment();

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">New Assessment</h1>
        <p className="text-muted-foreground">Complete the modules below to generate your AI Readiness Report.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Resume Intelligence
            </CardTitle>
            <CardDescription>Upload your latest PDF resume</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center gap-4">
              <FileText className="h-8 w-8 text-muted-foreground" />
              <div className="text-sm text-muted-foreground">Drag and drop your PDF here, or click to browse</div>
              <Button variant="secondary" data-testid="button-upload-resume">Select File</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Github className="h-5 w-5 text-primary" /> GitHub Analysis
            </CardTitle>
            <CardDescription>Connect to evaluate your code quality</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 rounded-lg p-6 flex flex-col items-center text-center gap-4 h-full justify-center">
              <Github className="h-8 w-8 text-muted-foreground" />
              <Button variant="outline" className="w-full max-w-xs" data-testid="button-connect-github">Connect GitHub</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5 text-primary" /> LinkedIn Audit
            </CardTitle>
            <CardDescription>Analyze your professional presence</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="bg-muted/50 rounded-lg p-6 flex flex-col items-center text-center gap-4 h-full justify-center">
              <Linkedin className="h-8 w-8 text-muted-foreground" />
              <Button variant="outline" className="w-full max-w-xs" data-testid="button-connect-linkedin">Connect LinkedIn</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-primary" /> Voice Introduction
            </CardTitle>
            <CardDescription>60-second "Tell me about yourself"</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="bg-muted/50 rounded-lg p-6 flex flex-col items-center text-center gap-4 h-full justify-center">
              <div className="h-16 w-full flex items-center justify-center gap-1">
                {[1,2,3,4,5,6,7,8,9,10].map(i => (
                  <div key={i} className="w-1.5 bg-muted-foreground/30 rounded-full" style={{ height: `${Math.random() * 100 + 20}%` }} />
                ))}
              </div>
              <Button className="w-full max-w-xs gap-2" data-testid="button-start-recording">
                <Play className="h-4 w-4" /> Start Recording
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end pt-6 border-t">
        <Button size="lg" data-testid="button-submit-assessment">Submit for Analysis</Button>
      </div>
    </div>
  );
}