import * as React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoadingState } from '@/components/ui';
import { AppShell } from './AppShell';

const DashboardPage = React.lazy(() => import('@/features/dashboard/DashboardPage'));
const OnboardingPage = React.lazy(() => import('@/features/onboarding/OnboardingPage'));
const LearnPage = React.lazy(() => import('@/features/learn/LearnPage'));
const LessonReaderPage = React.lazy(() => import('@/features/learn/LessonReaderPage'));
const PracticePage = React.lazy(() => import('@/features/practice/PracticePage'));
const MockHubPage = React.lazy(() => import('@/features/mock/MockHubPage'));
const MockRunnerPage = React.lazy(() => import('@/features/mock/MockRunnerPage'));
const ResultsPage = React.lazy(() => import('@/features/results/ResultsPage'));
const ReviewPage = React.lazy(() => import('@/features/review/ReviewPage'));
const SettingsPage = React.lazy(() => import('@/features/settings/SettingsPage'));

export function AppRoutes(): React.ReactElement {
  return (
    <React.Suspense fallback={<LoadingState />}>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:exam/:lessonId" element={<LessonReaderPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/mock" element={<MockHubPage />} />
          <Route path="/mock/run/:sessionId" element={<MockRunnerPage />} />
          <Route path="/results/:sessionId" element={<ResultsPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </React.Suspense>
  );
}
