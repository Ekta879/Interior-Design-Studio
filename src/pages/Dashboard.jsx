import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar.jsx";
import Overview from "./Overview.jsx";
import Booking from "./Booking.jsx";
import Profile from "./Profile.jsx";
import MyProjects from "./MyProjects.jsx";
import "./Dashboard.css";

const Dashboard = () => {
  const [active, setActive] = useState("overview");
  const navigate = useNavigate();

  const renderContent = () => {
    switch (active) {
      case "projects":
        return <MyProjects />;
      case "booking":
        return <Booking />;
      case "profile":
        return <Profile />;
      default:
        return <Overview />;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    navigate("/login"); // SPA navigation to login page
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="sidebar">
          <h2>Client Panel</h2>
          <button
            onClick={() => setActive("overview")}
            className={active === "overview" ? "active" : ""}
          >
            Overview
          </button>
          <button
            onClick={() => setActive("projects")}
            className={active === "projects" ? "active" : ""}
          >
            My Projects
          </button>
          <button
            onClick={() => setActive("booking")}
            className={active === "booking" ? "active" : ""}
          >
            Booking
          </button>
          <button
            onClick={() => setActive("profile")}
            className={active === "profile" ? "active" : ""}
          >
            Profile
          </button>
          <button onClick={handleLogout}>Logout</button>
        </div>
        <div className="content">
          {active === "overview" ? (
            <Overview onNavigate={(tab) => setActive(tab)} />
          ) : (
            renderContent()
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;