import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/layout/Layout';
import PublicLayout from '../components/layout/PublicLayout';

// Public Pages
import Home from '../pages/public/Home';
import TrainersPublic from '../pages/public/TrainersPublic';
import PricingPublic from '../pages/public/PricingPublic';
import ContactPublic from '../pages/public/ContactPublic';

// Admin Pages
import Dashboard from '../pages/Dashboard';
import Members from '../pages/Members';
import Plans from '../pages/Plans';
import Trainers from '../pages/Trainers';
import Renewals from '../pages/Renewals';
import Login from '../pages/Login';
import Inquiries from '../pages/Inquiries';
import Profile from '../pages/Profile';

const AdminProtectedRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();
  
  if (loading) {
    return <div className="h-screen w-screen flex items-center justify-center bg-surface-50">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (user?.role !== 'Admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Theme - Accessible to all */}
      <Route path="/publiclayout" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="/publiclayout/trainers" element={<TrainersPublic />} />
        <Route path="/publiclayout/pricing" element={<PricingPublic />} />
        <Route path="/publiclayout/contact" element={<ContactPublic />} />
      </Route>

      {/* Login Page */}
      <Route path="/" element={<Login />} />
      
      {/* Admin Panel - Only for ADMIN role */}
      <Route path="/admin" element={
        <AdminProtectedRoute>
          <Layout />
        </AdminProtectedRoute>
      }>
        <Route index element={<Dashboard />} />
        <Route path="members" element={<Members />} />
        <Route path="plans" element={<Plans />} />
        <Route path="trainers" element={<Trainers />} />
        <Route path="renewals" element={<Renewals />} />
        <Route path="inquiries" element={<Inquiries />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
