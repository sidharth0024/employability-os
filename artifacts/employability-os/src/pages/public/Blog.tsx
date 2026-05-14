import { Link } from "wouter";

export default function Blog() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex h-16 items-center px-6 border-b border-border/40">
        <div className="flex flex-1 items-center justify-between max-w-7xl mx-auto w-full">
          <Link href="/"><div className="font-bold text-lg tracking-tight cursor-pointer">Employability OS</div></Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/blog" className="text-foreground transition-colors">Blog</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto py-24 px-6">
        <h1 className="text-4xl font-bold mb-12">Insights</h1>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex flex-col gap-2 group cursor-pointer">
              <div className="aspect-video bg-muted rounded-lg w-full mb-2 border"></div>
              <div className="text-xs text-primary font-semibold">ENGINEERING</div>
              <h3 className="font-bold text-lg group-hover:underline">Why 80% of Junior Dev Resumes Fail ATS</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">Learn the exact keywords and formatting mistakes that are getting your resume auto-rejected.</p>
              <div className="text-xs text-muted-foreground mt-2">Oct 24, 2023 · 5 min read</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}