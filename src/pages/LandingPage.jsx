import { Link } from "react-router-dom";
import "./LandingPage.css";
import Navbar from "../Components/Navbar";
import villaImage from "../assets/Interior design background.jpg";
import minimalistApt from "../assets/Minimalist bedroom.jpg";
import luxuryDining from "../assets/luxury dinning table.jpg";

export default function LandingPage() {
  const backgroundStyle = {
    backgroundImage: `url(${villaImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <>
      <Navbar />
      <div className="landing" style={backgroundStyle}>
        <section className="hero">
          <div className="hero-container">
            <div className="hero-text">
              <h1>Transform Your Space Into Something Extraordinary</h1>
              <p>
                Expert interior design solutions that bring your vision to life.
                From concept to completion, we create spaces that inspire.
              </p>
              <div className="hero-buttons">
                <Link to="/register" className="btn primary">Start Your Project →</Link>
                <Link to="/projects" className="btn outline">View Portfolio</Link>
              </div>
              <div className="stats">
                <div><h3>500+</h3><span>Projects Completed</span></div>
                <div><h3>98%</h3><span>Client Satisfaction</span></div>
                <div><h3>15+</h3><span>Years Experience</span></div>
              </div>
            </div>

            <img
              src={villaImage}
              alt="Interior Design"
              className="hero-image"
            />
          </div>
        </section>

        <section className="services">
          <h2>Our Services</h2>
          <p className="subtitle">Comprehensive design solutions tailored to your needs</p>
          <div className="service-grid">
            <Link to="/services/1" className="service-card-link"><div className="service-card"><h3>Residential Design</h3><p>Beautiful living spaces that reflect your lifestyle</p></div></Link>
            <Link to="/services/3" className="service-card-link"><div className="service-card"><h3>Color Consulting</h3><p>Perfect color palettes for every mood</p></div></Link>
            <Link to="/services/2" className="service-card-link"><div className="service-card"><h3>Commercial Spaces</h3><p>Functional and inspiring work environments</p></div></Link>
            <Link to="/services/4" className="service-card-link"><div className="service-card"><h3>3D Visualization</h3><p>See your design before construction</p></div></Link>
          </div>
          <Link to="/services" className="view-all-btn">View All Services →</Link>
        </section>

        <section className="featured-projects">
          <h2>Featured Projects</h2>
          <p className="subtitle">Check out some of our recent work</p>
          <div className="projects-preview">
            <Link to="/projects/1" className="project-link">
              <img src={villaImage} alt="Project" />
              <h4>Modern Villa Design</h4>
            </Link>
            <Link to="/projects/2" className="project-link">
              <img src={luxuryDining} alt="Project" />
              <h4>Contemporary Office</h4>
            </Link>
            <Link to="/projects/3" className="project-link">
              <img src={minimalistApt} alt="Project" />
              <h4>Minimalist Apartment</h4>
            </Link>
          </div>
          <Link to="/projects" className="view-all-btn">View All Projects →</Link>
        </section>

        <section className="team-preview">
          <h2>Our Team</h2>
          <p className="subtitle">Meet our talented designers and architects</p>
          <div className="team-preview-grid">
            <Link to="/team/1" className="team-member-link">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" alt="Designer" />
              <h4>Sarah Johnson</h4>
              <p>Lead Designer</p>
            </Link>
            <Link to="/team/2" className="team-member-link">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" alt="Designer" />
              <h4>Michael Chen</h4>
              <p>Commercial Specialist</p>
            </Link>
          </div>
          <Link to="/team" className="view-all-btn">View Full Team →</Link>
        </section>

        <section className="testimonials">
          <h2>What Our Clients Say</h2>
          <p className="subtitle">Real feedback from our satisfied clients</p>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"DesignSpace completely transformed our home. The attention to detail was incredible!"</p>
              <h4>John & Mary Smith</h4>
              <span>Residential Client</span>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Professional, creative, and delivered exactly what we envisioned for our office."</p>
              <h4>Tech Startup Inc.</h4>
              <span>Commercial Client</span>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"The team exceeded our expectations. Highly recommended for any design project!"</p>
              <h4>Robert Johnson</h4>
              <span>Boutique Hotel Owner</span>
            </div>
          </div>
        </section>

        <section className="cta">
          <h2>Ready to Transform Your Space?</h2>
          <p>Let's create something beautiful together</p>
          <Link to="/register" className="btn white">Get Started Today →</Link>
        </section>

        <footer className="footer">
          <p>© 2026 DesignSpace. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
