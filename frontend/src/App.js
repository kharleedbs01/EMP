import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import './index.css';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Programs from './pages/Programs';
import ProgramDetail from './pages/ProgramDetail';
import DonationPage from './pages/DonationPage';

// User dashboard
import UserDashboard from './pages/user/UserDashboard';
import MyApplications from './pages/user/MyApplications';
import UserNotifications from './pages/user/UserNotifications';
import UserChat from './pages/user/UserChat';
import UserFeedback from './pages/user/UserFeedback';
import ApplyPage from './pages/user/ApplyPage';

// Admin dashboard
import AdminDashboard from './pages/admin/AdminDashboard';
import ManagePrograms from './pages/admin/ManagePrograms';
import AddProgram from './pages/admin/AddProgram';
import ApplicationsReview from './pages/admin/ApplicationsReview';
import DonationsList from './pages/admin/DonationsList';
import AnalyticsDashboard from './pages/admin/AnalyticsDashboard';
import AnnouncementsAdmin from './pages/admin/AnnouncementsAdmin';
import FeedbackResponses from './pages/admin/FeedbackResponses';
import AdminChat from './pages/admin/AdminChat';
import UsersList from './pages/admin/UsersList';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

const GuestRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:id" element={<ProgramDetail />} />
          <Route path="/donate" element={<DonationPage />} />

          {/* Auth */}
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

          {/* User Dashboard */}
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/dashboard/applications" element={<ProtectedRoute><MyApplications /></ProtectedRoute>} />
          <Route path="/dashboard/notifications" element={<ProtectedRoute><UserNotifications /></ProtectedRoute>} />
          <Route path="/dashboard/chat" element={<ProtectedRoute><UserChat /></ProtectedRoute>} />
          <Route path="/dashboard/feedback" element={<ProtectedRoute><UserFeedback /></ProtectedRoute>} />
          <Route path="/apply/:programId" element={<ProtectedRoute><ApplyPage /></ProtectedRoute>} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/programs" element={<ProtectedRoute adminOnly><ManagePrograms /></ProtectedRoute>} />
          <Route path="/admin/programs/new" element={<ProtectedRoute adminOnly><AddProgram /></ProtectedRoute>} />
          <Route path="/admin/programs/edit/:id" element={<ProtectedRoute adminOnly><AddProgram /></ProtectedRoute>} />
          <Route path="/admin/applications" element={<ProtectedRoute adminOnly><ApplicationsReview /></ProtectedRoute>} />
          <Route path="/admin/donations" element={<ProtectedRoute adminOnly><DonationsList /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute adminOnly><AnalyticsDashboard /></ProtectedRoute>} />
          <Route path="/admin/announcements" element={<ProtectedRoute adminOnly><AnnouncementsAdmin /></ProtectedRoute>} />
          <Route path="/admin/feedback" element={<ProtectedRoute adminOnly><FeedbackResponses /></ProtectedRoute>} />
          <Route path="/admin/chat" element={<ProtectedRoute adminOnly><AdminChat /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute adminOnly><UsersList /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
