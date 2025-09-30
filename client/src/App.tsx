import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { BottomNavigation } from "./components/BottomNavigation";
import { AuthForm } from "./components/AuthForm";
import { OnboardingSurvey } from "./components/OnboardingSurvey";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import CalendarPage from "./pages/CalendarPage";
import MessagesPage from "./pages/MessagesPage";
import ProfilePage from "./pages/ProfilePage";
import BookingPreview from "./pages/BookingPreview";
import AISearchPreview from "./pages/AISearchPreview";
import PreviewLinks from "./pages/PreviewLinks";

function App() {
  //todo: remove mock functionality - replace with real auth
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [activeTab, setActiveTab] = useState("home");

  const handleAuth = (email: string, password: string) => {
    console.log("Auth submitted:", { email, password });
    if (authMode === "signup") {
      setShowOnboarding(true);
    } else {
      setIsAuthenticated(true);
    }
  };

  const handleOnboardingComplete = (preferences: Record<string, string[]>) => {
    console.log("Onboarding completed with preferences:", preferences);
    setShowOnboarding(false);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated && !showOnboarding) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <AuthForm
              mode={authMode}
              onSubmit={handleAuth}
              onToggleMode={() => setAuthMode(authMode === "login" ? "signup" : "login")}
            />
          </div>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  if (showOnboarding) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <OnboardingSurvey onComplete={handleOnboardingComplete} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Switch>
          <Route path="/previews" component={PreviewLinks} />
          <Route path="/preview/booking" component={BookingPreview} />
          <Route path="/preview/ai-search" component={AISearchPreview} />
          <Route path="*">
            <div className="min-h-screen bg-background">
              {activeTab === "home" && <HomePage />}
              {activeTab === "search" && <SearchPage />}
              {activeTab === "calendar" && <CalendarPage />}
              {activeTab === "messages" && <MessagesPage />}
              {activeTab === "profile" && <ProfilePage />}
              
              <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            </div>
          </Route>
        </Switch>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
