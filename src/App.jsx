import React from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Outlet } from "react-router-dom";
import { navItems } from "./nav-items";
import { ThemeProvider } from "./components/ThemeProvider";
import BottomActionBar from "./components/BottomActionBar";
import Quests from "./pages/Quests.jsx";
import Achievements from "./pages/Achievements.jsx";
import Notifications from "./pages/Notifications.jsx";
import Settings from "./pages/Settings.jsx";
import Help from "./pages/Help.jsx";
import AccountInfo from "./pages/AccountInfo.jsx";
import PrivacySettings from "./pages/PrivacySettings.jsx";
import PushSettings from "./pages/PushSettings.jsx";
import ClubDetail from "./pages/ClubDetail.jsx";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

const Layout = () => (
  <>
    <Outlet />
    <BottomActionBar />
  </>
);

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              {navItems.map(({ to, page }) => (
                <Route key={to} path={to} element={page} />
              ))}
              <Route path="/quests" element={<Quests />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
              <Route path="/account-info" element={<AccountInfo />} />
              <Route path="/privacy-settings" element={<PrivacySettings />} />
              <Route path="/push-settings" element={<PushSettings />} />
              <Route path="/clubs/:id" element={<ClubDetail />} />
            </Route>
          </Routes>
        </HashRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
