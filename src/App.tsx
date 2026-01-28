import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "@/components/layout/Header";

import Index from "./pages/Index";
import UploadPage from "./pages/UploadPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import DashboardPage from "./pages/DashboardPage";
import AuthPage from "./pages/Auth";
import NotFound from "./pages/NotFound";
import LiveRecord from "./pages/LiveRecord";
import { CoachDashboard } from "@/components/dashboard/CoachDashboard";
import { Profile } from "@/components/dashboard/Profile";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Header />
          <div className="pt-20 min-h-screen bg-background">
            <Routes>
              {/* Landing Page */}
              <Route path="/" element={<Index />} />

              {/* Auth Routes */}
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />

              {/* Upload Page */}
              <Route path="/upload" element={<UploadPage />} />
              <Route path="/live-record" element={<LiveRecord />} />

              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              {/* New Routes */}
              <Route path="/coach-dashboard" element={<CoachDashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/athlete/:id" element={<DashboardPage />} />

              {/* 404 Page */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;