import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import TechnicianDetail from './pages/TechnicianDetail';
import SubmitListing from './pages/SubmitListing';
import Auth from './pages/Auth';
import HomeownerDashboard from './pages/HomeownerDashboard';
import TechnicianDashboard from './pages/TechnicianDashboard';
import Messages from './pages/Messages';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/listings/:id" element={<TechnicianDetail />} />
        <Route path="/submit-listing" element={<SubmitListing />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <HomeownerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/messages"
          element={
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/technician-dashboard"
          element={
            <ProtectedRoute techOnly>
              <TechnicianDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
