import { useState } from "react";
import { Link } from "react-router-dom";
import "./Projects.css";
import Navbar from "../Components/Navbar";

const projectsData = [
  {
    id: 1,
    title: "Modern Villa Design",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop",
    year: 2024
  },
  {
    id: 2,
    title: "Contemporary Office Space",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=400&fit=crop",
    year: 2024
  },
  {
    id: 3,
    title: "Minimalist Apartment",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1540932239986-310128078e6c?w=500&h=400&fit=crop",
    year: 2023
  },
  {
    id: 4,
    title: "Luxury Retail Store",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=400&fit=crop",
    year: 2023
  },
  {
    id: 5,
    title: "Cozy Cafe Interior",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=400&fit=crop",
    year: 2024
  },
  {
    id: 6,
    title: "Boutique Hotel Lobby",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1571896349842-d5d42e696b94?w=500&h=400&fit=crop",
    year: 2023
  }
];

const categories = ["All", ...new Set(projectsData.map(p => p.category))];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projectsData 
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <>
      <Navbar />
      <div className="projects-page">
        <section className="projects-hero">
          <h1>Our Projects</h1>
          <p>Explore our portfolio of beautiful interior design projects</p>
        </section>

        <section className="projects-section">
          <div className="category-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <span className="view-btn">View Project →</span>
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.category} • {project.year}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
