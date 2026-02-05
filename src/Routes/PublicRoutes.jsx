import { Routes, Route } from "react-router-dom";
import Services from "../pages/Services.jsx";
import Projects from "../pages/Projects.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import LandingPage from "../pages/LandingPage.jsx";
// Dashboard is now handled via private routes


const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/services" element={<Services />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default PublicRoutes;