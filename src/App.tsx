import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/i18n/I18nProvider";

import RootRedirect from "./pages/RootRedirect";
import MainLinks from "./pages/MainLinks";
import TourStart from "./pages/TourStart";
import TourProfile from "./pages/TourProfile";
import TourQuestions from "./pages/TourQuestions";
import TourResult from "./pages/TourResult";
import ShareLanding from "./pages/ShareLanding";
import ErrorPage from "./pages/ErrorPage";
import NotFound from "./pages/NotFound.tsx";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLinks from "./pages/admin/AdminLinks";
import AdminQuestions from "./pages/admin/AdminQuestions";
import AdminResults from "./pages/admin/AdminResults";
import AdminSubmissions from "./pages/admin/AdminSubmissions";
import AdminQR from "./pages/admin/AdminQR";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootRedirect />} />

            {/* Locale-scoped public routes */}
            <Route
              path="/:locale"
              element={
                <I18nProvider>
                  <MainLinks />
                </I18nProvider>
              }
            />
            <Route
              path="/:locale/tour"
              element={
                <I18nProvider>
                  <TourStart />
                </I18nProvider>
              }
            />
            <Route
              path="/:locale/tour/profile"
              element={
                <I18nProvider>
                  <TourProfile />
                </I18nProvider>
              }
            />
            <Route
              path="/:locale/tour/questions"
              element={
                <I18nProvider>
                  <TourQuestions />
                </I18nProvider>
              }
            />
            <Route
              path="/:locale/tour/result/:token"
              element={
                <I18nProvider>
                  <TourResult />
                </I18nProvider>
              }
            />
            <Route
              path="/:locale/share/:token"
              element={
                <I18nProvider>
                  <ShareLanding />
                </I18nProvider>
              }
            />
            <Route
              path="/:locale/error"
              element={
                <I18nProvider>
                  <ErrorPage />
                </I18nProvider>
              }
            />

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="links" element={<AdminLinks />} />
              <Route path="tour/questions" element={<AdminQuestions />} />
              <Route path="tour/results" element={<AdminResults />} />
              <Route path="submissions" element={<AdminSubmissions />} />
              <Route path="qr" element={<AdminQR />} />
            </Route>

            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
