import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import BookingForm from './components/BookingForm';
import SignIn from './components/SignIn';
import Profile from './components/Profile';
import AiPlanner from './components/AiPlanner';
import Hotels from './components/Hotels';
import AdminPanel from './components/AdminPanel';
import Restaurants from './components/Restaurants';
import SavedTrips from './components/SavedTrips';
import BusinessRegistration from './components/BusinessRegistration';
import BusinessDashboard from './components/BusinessDashboard';
import VerificationPending from './components/VerificationPending';
import Leaderboard from './components/Leaderboard';
import RewardsStore from './components/RewardsStore';
import SocialFeed from './components/SocialFeed';
import TravelBlogs from './components/TravelBlogs';
import ExplorePage from './components/ExplorePage';
import GroupTripPlanner from './components/GroupTripPlanner';
import TravelPassport from './components/TravelPassport';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { CurrencyProvider } from './context/CurrencyContext';
import './App.css';

function ProfileRoute() {
  const { user } = useContext(AuthContext);
  return user ? <Profile /> : <SignIn />;
}

/** Route guard: only accessible if user is authenticated */
function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/profile" replace />;
}

/** Route guard: only accessible by approved business partners */
function BusinessRoute({ children }) {
  const { user, verificationStatus } = useContext(AuthContext);
  if (!user) return <Navigate to="/profile" replace />;
  if (user.role !== 'BUSINESS_PARTNER') return <Navigate to="/" replace />;
  if (verificationStatus !== 'APPROVED') return <Navigate to="/business/pending" replace />;
  return children;
}

/** Route guard: only accessible by admin */
function AdminRoute({ children }) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/profile" replace />;
  if (user.role !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <Router>
          <div className="app-container">
            <Navbar />
            <main>
              <Routes>
                {/* Existing routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/hotels" element={<Hotels />} />
                <Route path="/bookings" element={<BookingForm />} />
                <Route path="/profile" element={<ProfileRoute />} />
                <Route path="/planner" element={<AiPlanner />} />
                <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
                <Route path="/restaurants" element={<Restaurants />} />
                <Route path="/saved-trips" element={<SavedTrips />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/rewards" element={<RewardsStore />} />

                {/* Social Platform & Feature routes */}
                <Route path="/social" element={<SocialFeed />} />
                <Route path="/blogs" element={<TravelBlogs />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/group-trips" element={<GroupTripPlanner />} />
                <Route path="/passport" element={<TravelPassport />} />

                {/* Business partner routes */}
                <Route path="/business/register" element={
                  <ProtectedRoute><BusinessRegistration /></ProtectedRoute>
                } />
                <Route path="/business/dashboard" element={
                  <BusinessRoute><BusinessDashboard /></BusinessRoute>
                } />
                <Route path="/business/pending" element={
                  <ProtectedRoute><VerificationPending /></ProtectedRoute>
                } />
              </Routes>
            </main>
          </div>
        </Router>
      </CurrencyProvider>
    </AuthProvider>
  );
}

export default App;
