import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Linkedin as LinkedinIcon, Users, Eye, Search, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Linkedin() {
  return (
    <div className="p-4 max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <LinkedinIcon className="h-8 w-8 text-[#0A66C2]" /> LinkedIn Intelligence
          </h1>
          <p className="text-muted-foreground mt-1">Simulated recruiter view and network analysis</p>
        </div>
        <Button variant="outline" data-testid="button-sync-linkedin">Sync Profile</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Profile Strength</CardTitle>
            <CardDescription>Based on recruiter search algorithms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-4xl font-black">72/100</div>
              <div className="text-sm font-bold text-orange-500">Needs Work</div>
            </div>
            <Progress value={72} className="h-2" />
            
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                <Search className="h-5 w-5 mt-0.5 text-primary" />
                <div>
                  <div className="font-bold text-sm">Search Visibility</div>
                  <div className="text-sm text-muted-foreground">You are missing key skills in your "About" section that recruiters actively search for.</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-destructive/10 border border-destructive/20 text-destructive-foreground rounded-lg">
                <AlertCircle className="h-5 w-5 mt-0.5" />
                <div>
                  <div className="font-bold text-sm">Headline Optimization</div>
                  <div className="text-sm">Your headline is generic ("Student at XYZ University"). Update it to reflect your target role and value proposition.</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold">142</div>
                <div className="text-sm text-muted-foreground">Profile Views (90d)</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold">314</div>
                <div className="text-sm text-muted-foreground">Connections</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}