import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex h-16 items-center px-6 border-b border-border/40">
        <div className="flex flex-1 items-center justify-between max-w-7xl mx-auto w-full">
          <Link href="/"><div className="font-bold text-lg tracking-tight cursor-pointer">Employability OS</div></Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/pricing" className="text-foreground transition-colors">Pricing</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto py-24 px-6">
        <h1 className="text-4xl font-bold mb-6 text-center">Pricing</h1>
        <div className="grid gap-8 sm:grid-cols-3 mt-12">
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="font-bold text-xl mb-2">Free</h3>
            <p className="text-3xl font-bold mb-6">$0</p>
            <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
              <li>1 Resume Scan/mo</li>
              <li>Basic GitHub Stats</li>
            </ul>
            <Button className="w-full" variant="outline">Current Plan</Button>
          </div>
          <div className="p-6 border rounded-lg bg-primary/10 border-primary relative">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-bl-lg rounded-tr-lg font-bold">POPULAR</div>
            <h3 className="font-bold text-xl mb-2 text-primary">Pro</h3>
            <p className="text-3xl font-bold mb-6">$29<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
            <ul className="space-y-2 mb-6 text-sm">
              <li>Unlimited Resume Scans</li>
              <li>Deep GitHub Analysis</li>
              <li>Mock Interviews</li>
              <li>AI Communication Lab</li>
            </ul>
            <Button className="w-full">Upgrade to Pro</Button>
          </div>
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="font-bold text-xl mb-2">Recruiter</h3>
            <p className="text-3xl font-bold mb-6">$99<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
            <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
              <li>Batch Processing</li>
              <li>Candidate Search</li>
              <li>API Access</li>
            </ul>
            <Button className="w-full" variant="outline">Contact Sales</Button>
          </div>
        </div>
      </main>
    </div>
  );
}