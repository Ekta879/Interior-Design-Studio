import { Link } from "react-router-dom";
import "./Services.css";
import Navbar from "../Components/Navbar";

const servicesData = [
  {
    id: 1,
    title: "Residential Design",
    description: "Transform your home into a beautiful sanctuary",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
    details: "Full residential design services including space planning, color consultation, and furniture selection."
  },
  {
    id: 2,
    title: "Commercial Spaces",
    description: "Create inspiring work environments for your business",
    icon: "🏢",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
    details: "Professional commercial interior design tailored to your business needs and brand identity."
  },
  {
    id: 3,
    title: "Color Consulting",
    description: "Perfect color palettes for every mood and space",
    icon: "🎨",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    details: "Expert color selection and consultation to create harmonious palettes that reflect your style."
  },
  {
    id: 4,
    title: "3D Visualization",
    description: "See your design before construction begins",
    icon: "🖥️",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    details: "Advanced 3D rendering and visualization to help you visualize the final result."
  },
  {
    id: 5,
    title: "Kitchen Design",
    description: "Modern kitchens that blend style and functionality",
    icon: "👨‍🍳",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
    details: "Specialized kitchen design focusing on layout, appliances, and aesthetic appeal."
  },
  {
    id: 6,
    title: "Renovation Projects",
    description: "Breathe new life into existing spaces",
    icon: "🔧",
    image: "https://images.unsplash.com/photo-1585128586688-7a5f0dd97253?w=600&h=400&fit=crop",
    details: "Complete renovation services to modernize and enhance your existing interiors."
  }
];

export default function Services() {
  return (
    <>
      <Navbar />
      <div className="services-page">
        <section className="services-hero">
          <h1>Our Services</h1>
          <p>Comprehensive design solutions tailored to your needs</p>
        </section>

        <section className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-content">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to={`/services/${service.id}`} className="learn-more">
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
