import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import AddRace from "./pages/admin/AddRace";
import DeleteOwner from "./pages/admin/DeleteOwner";
import MoveHorse from "./pages/admin/MoveHorse";
import ApproveTrainer from "./pages/admin/ApproveTrainer";
import BrowseHorses from "./pages/guest/BrowseHorses";
import WinningTrainers from "./pages/guest/WinningTrainers";
import TrainerEarnings from "./pages/guest/TrainerEarnings";
import TrackStats from "./pages/guest/TrackStats";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          {/* Admin routes (require login) */}
          <Route path="/admin/add-race" element={<ProtectedRoute><AddRace /></ProtectedRoute>} />
          <Route path="/admin/delete-owner" element={<ProtectedRoute><DeleteOwner /></ProtectedRoute>} />
          <Route path="/admin/move-horse" element={<ProtectedRoute><MoveHorse /></ProtectedRoute>} />
          <Route path="/admin/approve-trainer" element={<ProtectedRoute><ApproveTrainer /></ProtectedRoute>} />

          {/* Guest routes (require login) */}
          <Route path="/guest/browse-horses" element={<ProtectedRoute><BrowseHorses /></ProtectedRoute>} />
          <Route path="/guest/winning-trainers" element={<ProtectedRoute><WinningTrainers /></ProtectedRoute>} />
          <Route path="/guest/trainer-earnings" element={<ProtectedRoute><TrainerEarnings /></ProtectedRoute>} />
          <Route path="/guest/track-stats" element={<ProtectedRoute><TrackStats /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
