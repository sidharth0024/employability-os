import { Link } from "wouter";

export default function Features() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex h-16 items-center px-6 border-b border-border/40">
        <div className="flex flex-1 items-center justify-between max-w-7xl mx-auto w-full">
          <Link href="/"><div className="font-bold text-lg tracking-tight cursor-pointer">Employability OS</div></Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/features" className="text-foreground transition-colors">Features</Link>
            <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto py-24 px-6">
        <h1 className="text-4xl font-bold mb-6">Features</h1>
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="font-bold text-lg mb-2">Resume Intelligence</h3>
            <p className="text-muted-foreground">Deep ATS parsing and keyword gap analysis against live job markets.</p>
          </div>
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="font-bold text-lg mb-2">GitHub Analysis</h3>
            <p className="text-muted-foreground">Code complexity, architecture scoring, and deployment tracking.</p>
          </div>
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="font-bold text-lg mb-2">Communication AI</h3>
            <p className="text-muted-foreground">Voice analysis for confidence, clarity, and filler words.</p>
          </div>
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="font-bold text-lg mb-2">Mock Interviews</h3>
            <p className="text-muted-foreground">Adaptive questioning based on your resume and target role.</p>
          </div>
        </div>
      </main>
    </div>
  );
}