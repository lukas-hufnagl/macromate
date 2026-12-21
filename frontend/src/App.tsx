/**
 * MacroMate – App Component
 * Root-Komponente mit React Router, Theme, i18n und Toast-Notifications.
 */

import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './stores/authStore';
import { useThemeStore } from './stores/themeStore';
import { ConfirmProvider } from './components/ConfirmDialog';

// Layout
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import OnboardingWizard, { goalsFromTDEE } from './components/OnboardingWizard';
import { profileAPI } from './services/api';
import { useGoalStore } from './stores/goalStore';

const SKIP_KEY = 'macromate-onboarding-skipped';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TodayPage from './pages/TodayPage';
import WeekPage from './pages/WeekPage';
import ShoppingPage from './pages/ShoppingPage';
import RecipesPage from './pages/RecipesPage';
import ProfilePage from './pages/ProfilePage';
import PricingPage from './pages/PricingPage';
import SharedPlanPage from './pages/SharedPlanPage';

export default function App() {
  const { isAuthenticated, user, checkAuth } = useAuthStore();
  const initTheme = useThemeStore((s) => s.init);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    checkAuth();
    initTheme();
  }, []);

  const setGoals = useGoalStore((s) => s.setGoals);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setShowOnboarding(false);
      return;
    }
    if (!user.onboarding_completed) {
      setShowOnboarding(localStorage.getItem(SKIP_KEY) !== String(user.id));
      return;
    }
    // Ziele kommen aus dem Profil, damit sie auf jedem Gerät stimmen
    profileAPI
      .getTDEE()
      .then((r) => setGoals(goalsFromTDEE(r)))
      .catch(() => undefined);
  }, [isAuthenticated, user?.id, user?.onboarding_completed]);

  return (
    <BrowserRouter>
      <ConfirmProvider>
        {showOnboarding && (
          <OnboardingWizard
            onComplete={() => setShowOnboarding(false)}
            onSkip={() => {
              if (user) localStorage.setItem(SKIP_KEY, String(user.id));
              setShowOnboarding(false);
            }}
          />
        )}

        {/* Toast Notifications */}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#16201B',
              color: '#FFFFFF',
              borderRadius: '14px',
              padding: '12px 16px',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#9FC0AB', secondary: '#16201B' } },
            error: { iconTheme: { primary: '#EE7F5D', secondary: '#16201B' } },
          }}
        />

        <Routes>
          {/* Landing Page — unauthenticated users */}
          <Route
            path="/"
            element={isAuthenticated ? <Navigate to="/today" replace /> : <LandingPage />}
          />

          {/* Public Routes */}
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/today" replace /> : <LoginPage />}
          />
          <Route
            path="/register"
            element={isAuthenticated ? <Navigate to="/today" replace /> : <RegisterPage />}
          />

          {/* Shared Plan — public, no auth required */}
          <Route path="/shared/:shareToken" element={<SharedPlanPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/today" element={<TodayPage />} />
            <Route path="/week" element={<WeekPage />} />
            <Route path="/shopping" element={<ShoppingPage />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/pricing" element={<PricingPage />} />
          </Route>

          {/* Alte Adressen weiterleiten */}
          <Route path="/dashboard" element={<Navigate to="/today" replace />} />
          <Route path="/meal-planner" element={<Navigate to="/week" replace />} />
          <Route path="/shopping-list" element={<Navigate to="/shopping" replace />} />

          {/* Catch-All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ConfirmProvider>
    </BrowserRouter>
  );
}
