import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  FileText, 
  Github, 
  Linkedin, 
  Mic, 
  Users, 
  Target, 
  Map, 
  Briefcase, 
  BarChart3, 
  Settings, 
  ShieldAlert,
  Menu,
  Bell,
  Search,
  Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const sidebarNavItems = [
  {
    title: "Main",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Assessment", href: "/assessment", icon: Target },
      { title: "AI Report", href: "/report", icon: FileText },
    ]
  },
  {
    title: "Analysis",
    items: [
      { title: "Resume Intelligence", href: "/resume", icon: FileText },
      { title: "GitHub Intelligence", href: "/github", icon: Github },
      { title: "LinkedIn Intelligence", href: "/linkedin", icon: Linkedin },
    ]
  },
  {
    title: "Practice",
    items: [
      { title: "Communication Lab", href: "/communication", icon: Mic },
      { title: "Mock Interviews", href: "/interviews", icon: Users },
    ]
  },
  {
    title: "Career",
    items: [
      { title: "Skill Map", href: "/skills", icon: Target },
      { title: "Roadmaps", href: "/roadmap", icon: Map },
      { title: "Job Match", href: "/jobs", icon: Briefcase },
    ]
  },
  {
    title: "Insights",
    items: [
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
    ]
  },
  {
    title: "Config",
    items: [
      { title: "Settings", href: "/settings", icon: Settings },
      { title: "Admin Panel", href: "/admin", icon: ShieldAlert },
    ]
  }
];

function SidebarNav({ className }: { className?: string }) {
  const [location] = useLocation();

  return (
    <nav className={cn("flex flex-col gap-6 py-6 px-4 h-full overflow-y-auto", className)}>
      <div className="flex items-center gap-2 px-2 mb-2">
        <div className="h-8 w-8 bg-primary rounded flex items-center justify-center">
          <span className="text-primary-foreground font-bold">E</span>
        </div>
        <span className="font-bold text-lg">Employability OS</span>
      </div>

      {sidebarNavItems.map((section, i) => (
        <div key={i} className="flex flex-col gap-1">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-1">
            {section.title}
          </h4>
          {section.items.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <span
                  className={cn(
                    "flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer",
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      ))}
      
      <div className="mt-auto pt-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <Avatar className="h-9 w-9">
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">Pro Plan</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-sidebar border-r border-sidebar-border">
        <SidebarNav />
      </aside>

      <div className="flex flex-col flex-1">
        {/* Top Navbar */}
        <header className="h-16 flex items-center gap-4 px-4 sm:px-6 border-b border-border bg-card">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden shrink-0">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 bg-sidebar border-sidebar-border text-sidebar-foreground">
              <SidebarNav />
            </SheetContent>
          </Sheet>

          <div className="flex-1 flex items-center max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search resources..."
                className="w-full bg-background pl-9"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-background rounded-full border text-sm font-medium">
              <span className="text-primary font-bold">74</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-green-500">Competitive</span>
            </div>
            
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-destructive rounded-full" />
            </Button>
            
            <Button size="sm" className="gap-2 hidden sm:flex">
              <Bot className="h-4 w-4" />
              AI Assistant
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}