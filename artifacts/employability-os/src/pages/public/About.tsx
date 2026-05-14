import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex h-16 items-center px-6 border-b border-border/40">
        <div className="flex flex-1 items-center justify-between max-w-7xl mx-auto w-full">
          <Link href="/"><div className="font-bold text-lg tracking-tight cursor-pointer">Employability OS</div></Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="text-foreground transition-colors">About</Link>
            <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto py-24 px-6">
        <h1 className="text-4xl font-bold mb-6">Our Mission</h1>
        <p className="text-lg text-muted-foreground mb-8">
          We believe the employability crisis is a data problem. Students are applying to hundreds of jobs without knowing why they are failing. We're building the intelligence layer to fix that.
        </p>
      </main>
    </div>
  );
}