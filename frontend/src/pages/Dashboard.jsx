import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import ThemeToggle from "../components/ThemeToggle";
import "../styles/Dashboard.css";



const QUICK_ACTIONS = [
  { to: "/chat", icon: "💬", label: "AI Chat", desc: "Start a new conversation" },
  { to: "/resume", icon: "📄", label: "Resume Analyzer", desc: "Get feedback on your resume" },
  { to: "/job-match", icon: "🎯", label: "Job Match", desc: "Compare resume to a role" },
  { to: "/interview", icon: "🎤", label: "Mock Interview", desc: "Practice with AI" },
  { to: "/cover-letter", icon: "✉️", label: "Cover Letter", desc: "Generate a draft" },
  { to: "/roadmap", icon: "🗺️", label: "Career Roadmap", desc: "Plan your next steps" },
  { to: "/history", icon: "📜", label: "Chat History", desc: "Review past sessions" },
  { to: "/reports", icon: "📂", label: "Report History", desc: "View saved AI reports" },
  { to: "/profile", icon: "👤", label: "Profile", desc: "Manage your account" },
];

export default function Dashboard() {
  const { logout } = useAuth();

  const [stats, setStats] = useState({
    total_chats: 0,
    ai_responses: 0,
    resume_analyses: 0,
  });

  const [user, setUser] = useState({
    full_name: "",
    email: "",
  });

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    fetchStats();
    fetchProfile();
  }, []);

  const fetchStats = async () => {
    setIsRefreshing(true);
    setStatsError("");
    try {
      const res = await api.get("/dashboard/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
      setStatsError("Couldn't refresh stats.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profile/");
      setUser(res.data);
    } catch (err) {
      console.error("Failed to fetch profile:", err);
    }
  };

  const initials = (user.full_name || "U")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="dashboard-page">
      {/* Top bar */}
      <header className="topbar">
        <div className="topbar-brand">Guardian AI</div>

        <div className="topbar-right">
          <ThemeToggle />

          <div className="user-chip">
            <div className="user-avatar">{initials}</div>
            <div className="user-meta">
              <span className="user-name">{user.full_name || "User"}</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>

          <button onClick={logout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {/* Page heading */}
        <div className="page-heading">
          <div>
            <h1>Welcome back{user.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}</h1>
            <p>Here's what's happening with your account today.</p>
          </div>

          <button onClick={fetchStats} className="btn btn-secondary" disabled={isRefreshing}>
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {statsError && <div className="inline-alert">{statsError}</div>}

        {/* Stats */}
        <section className="stats-grid">
          <StatCard icon="💬" title="Total Chats" value={stats.total_chats} variant="blue" />
          <StatCard icon="🤖" title="AI Responses" value={stats.ai_responses} variant="green" />
          <StatCard icon="📄" title="Resume Analyses" value={stats.resume_analyses} variant="orange" />
        </section>

        {/* Quick actions */}
        <section className="section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            {QUICK_ACTIONS.map(({ to, icon, label, desc }) => (
              <Link to={to} key={to} className="action-card">
                <span className="action-icon">{icon}</span>
                <div className="action-text">
                  <span className="action-label">{label}</span>
                  <span className="action-desc">{desc}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value, variant }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon stat-icon--${variant}`}>{icon}</div>
      <div className="stat-text">
        <span className="stat-title">{title}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  );
}