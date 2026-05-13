import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import ResultsPage from './pages/ResultsPage';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import SuccessPage from './pages/SuccessPage';
import TrackingPage from './pages/TrackingPage';
import ExplorePage from './pages/ExplorePage';
import DestinationPage from './pages/DestinationPage';
import DealsPage from './pages/DealsPage';
import ProfilePage from './pages/ProfilePage';
import TripsPage from './pages/TripsPage';
import OnboardingPage from './pages/OnboardingPage';
import { useAuthStore } from './store/authStore';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuthStore();
  if (!token) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/auth" element={<AuthPage />} />

        {/* Layout-wrapped routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/deals" element={<DealsPage />} />
          <Route path="/explore/:slug" element={<DestinationPage />} />

          {/* Protected */}
          <Route path="/booking/:resultId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
          <Route path="/success" element={<ProtectedRoute><SuccessPage /></ProtectedRoute>} />
          <Route path="/tracking/:bookingId" element={<ProtectedRoute><TrackingPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/trips" element={<ProtectedRoute><TripsPage /></ProtectedRoute>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
