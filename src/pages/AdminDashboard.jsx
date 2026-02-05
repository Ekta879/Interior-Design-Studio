import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ManageServices from "./ManageServices";
import ManageProjects from "./ManageProjects";
import ManageTeams from "./ManageTeams";
import ManageClients from "./ManageClients";
import ManageTestimonials from "./ManageTestimonials";
import AdminProfile from "./AdminProfile";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [active, setActive] = useState("dashboard");
  const navigate = useNavigate();

  const renderContent = () => {
    switch (active) {
      case "services":
        return <ManageServices />;
      case "projects":
        return <ManageProjects />;
      case "team":
        return <ManageTeams />;
      case "clients":
        return <ManageClients />;
      case "testimonials":
        return <ManageTestimonials />;
      case "profile":
        return <AdminProfile />;
      default:
        return (
          <div className="dashboard-main">
            <div className="dashboard-header">
              <div>
                <h1>Welcome back, Admin</h1>
                <p className="date-text">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="quick-actions">
                <button
                  className="btn-quick"
                  onClick={() => setActive("projects")}
                >
                  + New Project
                </button>
              </div>
            </div>

            <div className="dashboard-overview">
              <div className="overview-card card-projects">
                <div className="card-icon">📊</div>
                <div>
                  <h3>Total Projects</h3>
                  <div className="value">15</div>
                  <p className="trend">↑ 3 from last month</p>
                </div>
              </div>
              <div className="overview-card card-clients">
                <div className="card-icon">👥</div>
                <div>
                  <h3>Total Clients</h3>
                  <div className="value">8</div>
                  <p className="trend">↑ 2 new this month</p>
                </div>
              </div>
              <div className="overview-card card-services">
                <div className="card-icon">🎨</div>
                <div>
                  <h3>Total Services</h3>
                  <div className="value">6</div>
                  <p className="trend">All active</p>
                </div>
              </div>
              <div className="overview-card card-team">
                <div className="card-icon">👔</div>
                <div>
                  <h3>Team Members</h3>
                  <div className="value">5</div>
                  <p className="trend">100% availability</p>
                </div>
              </div>
            </div>

            <div className="dashboard-section">
              <h2>Recent Activity</h2>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-indicator completed"></div>
                  <div className="activity-body">
                    <p>
                      <strong>Project "Modern Villa"</strong> completed
                    </p>
                    <span className="time">2 hours ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-indicator new"></div>
                  <div className="activity-body">
                    <p>
                      <strong>New Client</strong> "Tech Startup Inc." registered
                    </p>
                    <span className="time">5 hours ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-indicator updated"></div>
                  <div className="activity-body">
                    <p>
                      <strong>Service</strong> "3D Visualization" details updated
                    </p>
                    <span className="time">1 day ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-indicator team"></div>
                  <div className="activity-body">
                    <p>
                      <strong>Team Member</strong> "Sarah Johnson" availability updated
                    </p>
                    <span className="time">2 days ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const handleLogout = () => {
    localStorage.clear(); // clear all admin tokens
    navigate("/");        // SPA navigation to landing page
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <h2>Admin Panel</h2>
        <button
          onClick={() => setActive("dashboard")}
          className={active === "dashboard" ? "active" : ""}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActive("projects")}
          className={active === "projects" ? "active" : ""}
        >
          Manage Projects
        </button>
        <button
          onClick={() => setActive("services")}
          className={active === "services" ? "active" : ""}
        >
          Manage Services
        </button>
        <button
          onClick={() => setActive("clients")}
          className={active === "clients" ? "active" : ""}
        >
          Manage Clients
        </button>
        <button
          onClick={() => setActive("team")}
          className={active === "team" ? "active" : ""}
        >
          Manage Team
        </button>
        <button
          onClick={() => setActive("testimonials")}
          className={active === "testimonials" ? "active" : ""}
        >
          Manage Testimonials
        </button>
        <button
          onClick={() => setActive("profile")}
          className={active === "profile" ? "active" : ""}
        >
          Settings
        </button>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
      <div className="admin-content">{renderContent()}</div>
    </div>
  );
};

export default AdminDashboard;