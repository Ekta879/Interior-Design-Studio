import "./ManageProjects.css";
import { useState, useMemo } from "react";
import villaImage from "../assets/Interior design background.jpg";
import minimalistApt from "../assets/Minimalist bedroom.jpg";
import luxuryDining from "../assets/luxury dinning table.jpg";
import Toast from "../Components/Toast";

const initialProjects = [
  { id: 1, title: "Modern Villa", desc: "Luxury villa renovation", image: villaImage },
  { id: 2, title: "Minimal Apartment", desc: "Cozy minimalist apartment", image: minimalistApt },
  { id: 3, title: "Office Remodel", desc: "Contemporary office layout", image: luxuryDining },
];

const ManageProjects = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(null);

  const filtered = useMemo(() => {
    if (!query) return projects;
    const q = query.toLowerCase();
    return projects.filter(
      (p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    );
  }, [projects, query]);

  const handleAdd = () => {
    const title = prompt("Project title:");
    if (!title) return;
    const id = Date.now();
    setProjects([{ id, title, desc: "New project", image: villaImage }, ...projects]);
    setToast({ message: `✨ Project "${title}" added successfully!`, type: "success" });
  };

  const handleDelete = (id, title) => {
    if (!confirm("Delete this project?")) return;
    setProjects(projects.filter((p) => p.id !== id));
    setToast({ message: `🗑️ Project "${title}" deleted successfully!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  return (
    <div className="manage-projects">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <div className="header-card">
        <div>
          <h1>Manage Projects</h1>
          <p className="muted">Add new projects, edit or remove existing ones.</p>
        </div>
        <div className="header-actions">
          <input
            className="search"
            placeholder="Search projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn add" onClick={handleAdd}>+ Add Project</button>
        </div>
      </div>

      <div className="projects-grid">
        {filtered.map((p) => (
          <div className="project-card" key={p.id}>
            <div className="thumb">
              <img src={p.image} alt={p.title} />
            </div>
            <div className="card-body">
              <h3>{p.title}</h3>
              <p className="desc">{p.desc}</p>
              <div className="card-actions">
                <button className="btn outline">Edit</button>
                <button className="btn danger" onClick={() => handleDelete(p.id, p.title)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProjects;