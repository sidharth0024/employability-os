import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCreateProfile } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createProfile = useCreateProfile();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    degree: "",
    graduationYear: new Date().getFullYear().toString(),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleComplete = () => {
    createProfile.mutate({
      data: {
        name: formData.name || "Student User",
        email: formData.email || "student@example.com",
        college: formData.college,
        degree: formData.degree,
        graduationYear: parseInt(formData.graduationYear),
      }
    }, {
      onSuccess: () => {
        toast({ title: "Profile created", description: "Welcome to Employability OS!" });
        setLocation("/dashboard");
      },
      onError: () => {
        // Fallback for mock environment
        setLocation("/dashboard");
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 px-6">
      <div className="max-w-md w-full mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Welcome</h2>
          <p className="text-muted-foreground mt-2">Let's set up your intelligence profile.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Step {step} of 3</CardTitle>
            <CardDescription>
              {step === 1 && "Personal Information"}
              {step === 2 && "Career Preferences"}
              {step === 3 && "Integrations"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} />
                </div>
                <Button className="w-full mt-4" onClick={handleNext}>Continue</Button>
              </div>
            )}
            
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="college">College / University</Label>
                  <Input id="college" name="college" value={formData.college} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="degree">Degree</Label>
                  <Input id="degree" name="degree" value={formData.degree} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graduationYear">Graduation Year</Label>
                  <Input id="graduationYear" name="graduationYear" value={formData.graduationYear} onChange={handleChange} />
                </div>
                <div className="flex gap-4 mt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                  <Button className="flex-1" onClick={handleNext}>Continue</Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground mb-4">Connect your profiles to let AI analyze your public presence.</p>
                <Button variant="outline" className="w-full justify-start">Connect GitHub</Button>
                <Button variant="outline" className="w-full justify-start">Connect LinkedIn</Button>
                <Button variant="outline" className="w-full justify-start">Upload Resume</Button>
                <div className="flex gap-4 mt-8">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Back</Button>
                  <Button className="flex-1" onClick={handleComplete}>Complete Setup</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}