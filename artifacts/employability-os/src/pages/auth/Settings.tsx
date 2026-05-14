import { useGetProfile, useUpdateProfile } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

export default function Settings() {
  const { data: profile, isLoading } = useGetProfile();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    degree: "",
    college: "",
    portfolioUrl: ""
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        degree: profile.degree || "",
        college: profile.college || "",
        portfolioUrl: profile.portfolioUrl || ""
      });
    }
  }, [profile]);

  const handleSave = () => {
    updateProfile.mutate({ data: formData }, {
      onSuccess: () => {
        toast({ title: "Settings saved", description: "Your profile has been updated." });
      }
    });
  };

  if (isLoading) {
    return <div className="p-4"><Skeleton className="h-[400px] max-w-2xl mx-auto" /></div>;
  }

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and integrations.</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="mb-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your basic details used for analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="degree">Degree</Label>
                  <Input id="degree" value={formData.degree} onChange={e => setFormData(p => ({...p, degree: e.target.value}))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="college">College / University</Label>
                  <Input id="college" value={formData.college} onChange={e => setFormData(p => ({...p, college: e.target.value}))} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="portfolio">Portfolio URL</Label>
                <Input id="portfolio" value={formData.portfolioUrl} onChange={e => setFormData(p => ({...p, portfolioUrl: e.target.value}))} />
              </div>
              <div className="pt-4 flex justify-end">
                <Button onClick={handleSave} disabled={updateProfile.isPending} data-testid="button-save-settings">
                  {updateProfile.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <div className="font-bold">GitHub</div>
                  <div className="text-sm text-muted-foreground">{profile?.githubConnected ? "Connected" : "Not connected"}</div>
                </div>
                <Button variant={profile?.githubConnected ? "outline" : "default"}>
                  {profile?.githubConnected ? "Disconnect" : "Connect"}
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <div className="font-bold">LinkedIn</div>
                  <div className="text-sm text-muted-foreground">{profile?.linkedinConnected ? "Connected" : "Not connected"}</div>
                </div>
                <Button variant={profile?.linkedinConnected ? "outline" : "default"}>
                  {profile?.linkedinConnected ? "Disconnect" : "Connect"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}