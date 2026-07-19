import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ChatHistory from "./pages/ChatHistory";
import Profile from "./pages/Profile";
import JobMatch from "./pages/JobMatch";

import ProtectedRoute from "./components/ProtectedRoute";
import Interview from "./pages/Interview";
import CoverLetter from "./pages/CoverLetter";
import Roadmap from "./pages/Roadmap";
import ReportHistory from "./pages/ReportHistory";

export default function App() {
  return (
    <Routes>
      {/* Redirect */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Public Routes */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resume"
        element={
          <ProtectedRoute>
            <ResumeAnalyzer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <ChatHistory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/job-match"
        element={
          <ProtectedRoute>
            <JobMatch />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

      <Route
  path="/interview"
  element={
    <ProtectedRoute>
      <Interview />
    </ProtectedRoute>
  }
/>

<Route
  path="/cover-letter"
  element={
    <ProtectedRoute>
      <CoverLetter />
    </ProtectedRoute>
  }
/>
<Route
  path="/roadmap"
  element={
    <ProtectedRoute>
      <Roadmap />
    </ProtectedRoute>
  }
/>
<Route
  path="/reports"
  element={
    <ProtectedRoute>
      <ReportHistory />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}