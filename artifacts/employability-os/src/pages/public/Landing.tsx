import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex h-16 items-center px-6 border-b border-border/40">
        <div className="flex flex-1 items-center justify-between max-w-7xl mx-auto w-full">
          <div className="font-bold text-lg tracking-tight">Employability OS</div>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <div className="flex items-center gap-4 ml-4">
              <Link href="/onboarding" className="text-sm font-medium text-foreground hover:underline">Log in</Link>
              <Button asChild>
                <Link href="/onboarding">Start Free Assessment</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Know If You're Interview Ready <br/>
              <span className="text-muted-foreground">Before Recruiters Do.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The AI employability intelligence platform that audits your professional presence, 
              simulates interviews, and provides a data-driven path to landing your target role.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/onboarding">Start Free Assessment</Link>
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}