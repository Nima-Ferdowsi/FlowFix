import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ErrorBoundary from '../components/ui/ErrorBoundary/ErrorBoundary';

const HomePage = lazy(() => import('../pages/HomePage/HomePage'));
const DashboardPage = lazy(() => import('../pages/DashboardPage/DashboardPage'));
const DashboardTwoPage = lazy(() => import('../pages/DashboardTwoPage/DashboardTwoPage'));
const CRMAdminPage = lazy(() => import('../pages/CRMAdminPage/CRMAdminPage'));
const BookServicePage = lazy(() => import('../pages/BookServicePage/BookServicePage'));
const AIPlumberPage = lazy(() => import('../pages/AIPlumberPage/AIPlumberPage'));
const AboutPage = lazy(() => import('../pages/AboutPage/AboutPage'));
const ReviewPage = lazy(() => import('../pages/ReviewPage/ReviewPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage/ServicesPage'));

function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div className="text-primary font-headline-md text-headline-md animate-pulse">FlowFix</div>
    </div>
  );
}

function withErrorBoundary(Component: React.LazyExoticComponent<React.ComponentType>, fallback?: React.ReactNode) {
  return (
    <ErrorBoundary fallback={fallback}>
      <Suspense fallback={<LoadingFallback />}>
        <Component />
      </Suspense>
    </ErrorBoundary>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function AppRouter() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route element={<MainLayout />}>
        <Route index element={withErrorBoundary(HomePage)} />
        <Route path="dashboard" element={withErrorBoundary(DashboardPage)} />
        <Route path="dashboard2" element={withErrorBoundary(DashboardTwoPage)} />
        <Route path="crm" element={withErrorBoundary(CRMAdminPage)} />
        <Route path="book" element={withErrorBoundary(BookServicePage)} />
        <Route path="ai" element={withErrorBoundary(AIPlumberPage)} />
        <Route path="about" element={withErrorBoundary(AboutPage)} />
        <Route path="reviews" element={withErrorBoundary(ReviewPage)} />
        <Route path="services" element={withErrorBoundary(ServicesPage)} />
      </Route>
    </Routes>
    </>
  );
}
