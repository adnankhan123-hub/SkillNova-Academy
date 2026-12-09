
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Public Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Enrollment from './pages/Enrollment';

// Authentication Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Student Page
import StudentDashboard from './pages/StudentDashboard';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminCourses from './pages/AdminCourses';
import AdminEnrollments from './pages/AdminEnrollments';
import AdminStudents from './pages/AdminStudents';
import AdminMessages from './pages/AdminMessages';

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <Navigate
        to={user.role === 'admin' ? '/admin' : '/dashboard'}
        replace
      />
    );
  }

  return children;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Public Pages */}
        <Route
          path="/"
          element={<PublicLayout><Home /></PublicLayout>}
        />

        <Route
          path="/courses"
          element={<PublicLayout><Courses /></PublicLayout>}
        />

        <Route
          path="/courses/:id"
          element={<PublicLayout><CourseDetails /></PublicLayout>}
        />

        <Route
          path="/courses/:id/enroll"
          element={<PublicLayout><Enrollment /></PublicLayout>}
        />

        <Route
          path="/about"
          element={<PublicLayout><About /></PublicLayout>}
        />

        <Route
          path="/contact"
          element={<PublicLayout><Contact /></PublicLayout>}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<PublicLayout><Login /></PublicLayout>}
        />

        <Route
          path="/register"
          element={<PublicLayout><Register /></PublicLayout>}
        />

        {/* Student Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/courses"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminCourses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/enrollments"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminEnrollments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/students"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/messages"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminMessages />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route
          path="*"
          element={
            <PublicLayout>
              <div style={{ padding: '100px 20px', textAlign: 'center' }}>
                <h1>404 - Page Not Found</h1>
                <p>The page you requested does not exist.</p>
              </div>
            </PublicLayout>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
