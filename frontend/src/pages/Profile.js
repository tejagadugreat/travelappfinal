import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navigation from "../components/Navigation";
import appIcon from "../icons/icon.png";

function Profile() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalExpenses: 0,
    totalPlaces: 0,
  });

  useEffect(() => {
    // Fetch user stats - you can extend this to get actual stats from API
    const fetchStats = async () => {
      try {
        // This is a placeholder - you might want to create a stats API endpoint
        // For now, we'll use placeholder data
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();
  }, []);

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="app-container">
      <Navigation />
      <div className="page">
        <div className="profile-header">
          <div className="profile-avatar">
            <img src={appIcon} alt="Profile" className="profile-avatar-icon" />
          </div>
          <div className="profile-info">
            <h1>{user?.name || "User"}</h1>
            <p className="text-muted">{user?.email}</p>
            <div className="profile-badge">
              <span className="badge">{user?.role || "user"}</span>
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 4.418-4 8-8 8s-8-3.582-8-8 4-8 8-8 8 3.582 8 8z"></path>
                <path d="M12 2v4"></path>
                <path d="M12 14v4"></path>
                <path d="M2 12h4"></path>
                <path d="M18 12h4"></path>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalTrips}</div>
              <div className="stat-label">Total Trips</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-value">${stats.totalExpenses.toFixed(2)}</div>
              <div className="stat-label">Total Expenses</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalPlaces}</div>
              <div className="stat-label">Places Visited</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Account Information</h2>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Name</span>
              <span className="info-value">{user?.name || "N/A"}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{user?.email || "N/A"}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Member Since</span>
              <span className="info-value">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "N/A"}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Account Type</span>
              <span className="info-value">
                <span className="badge">{user?.role || "user"}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>About Your Travels</h2>
          <p className="text-muted">
            Welcome to your travel profile! Here you can view your travel statistics
            and manage your account information. Start creating trips to see your
            travel history and statistics update in real-time.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;

