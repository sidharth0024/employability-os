import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-provider";
import NotFound from "@/pages/not-found";

// Public Pages
import Landing from "@/pages/public/Landing";
import About from "@/pages/public/About";
import Features from "@/pages/public/Features";
import Pricing from "@/pages/public/Pricing";
import Blog from "@/pages/public/Blog";
import ApiDocs from "@/pages/public/ApiDocs";

// Layout
import { AppLayout } from "@/components/layout/AppLayout";

// Authenticated Pages
import Onboarding from "@/pages/auth/Onboarding";
import Dashboard from "@/pages/auth/Dashboard";
import Assessment from "@/pages/auth/Assessment";
import Report from "@/pages/auth/Report";
import Resume from "@/pages/auth/Resume";
import Github from "@/pages/auth/Github";
import Linkedin from "@/pages/auth/Linkedin";
import Communication from "@/pages/auth/Communication";
import Interviews from "@/pages/auth/Interviews";
import Skills from "@/pages/auth/Skills";
import Roadmap from "@/pages/auth/Roadmap";
import Jobs from "@/pages/auth/Jobs";
import Analytics from "@/pages/auth/Analytics";
import Settings from "@/pages/auth/Settings";
import Admin from "@/pages/auth/Admin";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppRoutes() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Landing} />
      <Route path="/about" component={About} />
      <Route path="/features" component={Features} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/blog" component={Blog} />
      <Route path="/api-docs" component={ApiDocs} />

      {/* Authenticated Routes with Layout */}
      <Route path="/onboarding" component={Onboarding} />
      
      <Route path="/:rest*">
        <AppLayout>
          <Switch>
            <Route path="/dashboard" component={Dashboard} />
            <Route path="/assessment" component={Assessment} />
            <Route path="/report" component={Report} />
            <Route path="/resume" component={Resume} />
            <Route path="/github" component={Github} />
            <Route path="/linkedin" component={Linkedin} />
            <Route path="/communication" component={Communication} />
            <Route path="/interviews" component={Interviews} />
            <Route path="/skills" component={Skills} />
            <Route path="/roadmap" component={Roadmap} />
            <Route path="/jobs" component={Jobs} />
            <Route path="/analytics" component={Analytics} />
            <Route path="/settings" component={Settings} />
            <Route path="/admin" component={Admin} />
            <Route component={NotFound} />
          </Switch>
        </AppLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <AppRoutes />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;