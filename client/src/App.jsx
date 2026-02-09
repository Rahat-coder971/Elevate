import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
// ADD THESE 2 LINES 👇
import MentorDashboard from './pages/MentorDashboard';  // Create this file next

function AppContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* ADD THIS 👇 */}
        <Route path="/mentors" element={<MentorDashboard />} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
