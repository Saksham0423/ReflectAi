import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute, PublicOnlyRoute } from '@/components/AuthGuard';
import { Loader } from '@/components/ui/Loader';

const LandingPage = lazy(() => import('@/pages/LandingPage').then((module) => ({ default: module.LandingPage })));
const LoginPage = lazy(() => import('@/pages/LoginPage').then((module) => ({ default: module.LoginPage })));
const SignupPage = lazy(() => import('@/pages/SignupPage').then((module) => ({ default: module.SignupPage })));
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const NewJournalEntryPage = lazy(() =>
  import('@/pages/NewJournalEntryPage').then((module) => ({ default: module.NewJournalEntryPage }))
);
const JournalHistoryPage = lazy(() =>
  import('@/pages/JournalHistoryPage').then((module) => ({ default: module.JournalHistoryPage }))
);
const JournalDetailPage = lazy(() =>
  import('@/pages/JournalDetailPage').then((module) => ({ default: module.JournalDetailPage }))
);
const BiasInsightsPage = lazy(() =>
  import('@/pages/BiasInsightsPage').then((module) => ({ default: module.BiasInsightsPage }))
);
const ReframingAssistantPage = lazy(() =>
  import('@/pages/ReframingAssistantPage').then((module) => ({ default: module.ReframingAssistantPage }))
);
const SettingsPage = lazy(() => import('@/pages/SettingsPage').then((module) => ({ default: module.SettingsPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));

export function AppRouter() {
  return (
    <Suspense fallback={<Loader label="Loading page..." />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<AppLayout />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="new-entry" element={<NewJournalEntryPage />} />
            <Route path="history" element={<JournalHistoryPage />} />
            <Route path="history/:entryId" element={<JournalDetailPage />} />
            <Route path="insights" element={<BiasInsightsPage />} />
            <Route path="reframe" element={<ReframingAssistantPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
