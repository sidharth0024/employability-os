import { Link } from "wouter";

export default function ApiDocs() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex h-16 items-center px-6 border-b border-border/40">
        <div className="flex flex-1 items-center justify-between max-w-7xl mx-auto w-full">
          <Link href="/"><div className="font-bold text-lg tracking-tight cursor-pointer">Employability OS</div></Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/api-docs" className="text-foreground transition-colors">API</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto py-24 px-6">
        <h1 className="text-4xl font-bold mb-6">API Documentation</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Integrate Employability OS intelligence directly into your platform.
        </p>
        <div className="bg-card border rounded-lg p-6 font-mono text-sm overflow-x-auto">
          <span className="text-muted-foreground">{"// Example Request"}</span>
          <br />
          <span className="text-primary">curl</span> -X POST https://api.employabilityos.com/v1/analyze
          <br />
          &nbsp;&nbsp;-H <span className="text-green-500">"Authorization: Bearer YOUR_API_KEY"</span>
          <br />
          &nbsp;&nbsp;-d <span className="text-green-500">'{"{"}"resume_url": "...", "target_role": "frontend"{"}"}'</span>
        </div>
      </main>
    </div>
  );
}