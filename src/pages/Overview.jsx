import "./Overview.css";
import { useState, useEffect } from "react";

const Overview = ({ onNavigate }) => {
  const [userName, setUserName] = useState("User");
  const [stats] = useState({
    projects: 2,
    completedProjects: 1,
    upcomingAppointments: 1,
    savedAmount: "$2,450"
  });

  // Load user name from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserName(profile.name || "User");
    }
  }, []);

  return (
    <div className="overview-container">
      {/* Welcome Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome back, <span className="user-name">{userName}</span>! 👋</h1>
          <p>Here's your design project overview</p>
        </div>
        <div className="hero-decoration">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card" onClick={() => onNavigate && onNavigate("projects")}>  
          <div className="stat-icon projects">📁</div>
          <div className="stat-content">
            <h3>Total Projects</h3>
            <p className="stat-value">{stats.projects}</p>
            <div className="progress-bar">
              <div className="progress" style={{width: "40%"}}></div>
            </div>
            <span className="progress-text">1 completed</span>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate && onNavigate("projects")}>  
          <div className="stat-icon completed">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">{stats.completedProjects}</p>
            <p className="stat-subtext">50% of total</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon appointments">📅</div>
          <div className="stat-content">
            <h3>Appointments</h3>
            <p className="stat-value">{stats.upcomingAppointments}</p>
            <p className="stat-subtext">Coming soon</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon savings">💰</div>
          <div className="stat-content">
            <h3>Total Invested</h3>
            <p className="stat-value">{stats.savedAmount}</p>
            <p className="stat-subtext">In projects</p>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn" onClick={() => onNavigate && onNavigate("projects") }>
            <span className="action-icon">📋</span>
            <span className="action-text">View Projects</span>
          </button>
          <button className="action-btn" onClick={() => onNavigate && onNavigate("booking") }>
            <span className="action-icon">📅</span>
            <span className="action-text">Book Appointment</span>
          </button>
          <button className="action-btn" onClick={() => alert("Contact form coming soon") }>
            <span className="action-icon">💬</span>
            <span className="action-text">Contact Designer</span>
          </button>
          <button className="action-btn" onClick={() => alert("Reports feature not implemented yet") }>
            <span className="action-icon">📊</span>
            <span className="action-text">View Reports</span>
          </button>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="recent-section">
        <h2>Recent Activity</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <h4>Living Room Redesign</h4>
              <p>Project updated - Design drafts ready for review</p>
              <span className="timeline-date">2 days ago</span>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <h4>Kitchen Renovation</h4>
              <p>New appointment scheduled with designer</p>
              <span className="timeline-date">1 week ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;