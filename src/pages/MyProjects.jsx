import "./MyProjects.css";
import { useState, useEffect } from "react";
import Toast from "../Components/Toast";

const initialProjects = [
  {
    id: 1,
    title: "Living Room Interior",
    category: "Residential",
    status: "in-progress",
    progress: 65,
    startDate: "Jan 15, 2026",
    dueDate: "Apr 15, 2026",
    designer: "Sarah Johnson",
    description: "Modern living room redesign with contemporary furniture",
    budget: "$5,000",
    spent: "$3,250",
    icon: "🛋️"
  },
  {
    id: 2,
    title: "Kitchen Renovation",
    category: "Residential",
    status: "completed",
    progress: 100,
    startDate: "Oct 20, 2025",
    dueDate: "Jan 10, 2026",
    designer: "Mike Chen",
    description: "Complete kitchen overhaul with new appliances and layout",
    budget: "$8,000",
    spent: "$7,800",
    icon: "🍳"
  },
  {
    id: 3,
    title: "Bedroom Makeover",
    category: "Residential",
    status: "in-progress",
    progress: 35,
    startDate: "Feb 1, 2026",
    dueDate: "May 1, 2026",
    designer: "Emma Williams",
    description: "Cozy bedroom with custom lighting and storage solutions",
    budget: "$3,500",
    spent: "$1,225",
    icon: "🛏️"
  }
];

const MyProjects = () => {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [filterTab, setFilterTab] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "Residential",
    status: "in-progress",
    progress: 0,
    startDate: "",
    dueDate: "",
    designer: "",
    description: "",
    budget: "",
    spent: "",
    icon: "📁"
  });

  // Load projects from localStorage on mount
  useEffect(() => {
    const savedProjects = localStorage.getItem("myProjects");
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      setProjects(initialProjects);
      localStorage.setItem("myProjects", JSON.stringify(initialProjects));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.designer || !formData.budget) {
      alert("Please fill required fields");
      return;
    }

    const newProject = {
      id: Date.now(),
      ...formData,
      progress: parseInt(formData.progress),
      icon: formData.icon || "📁"
    };

    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    localStorage.setItem("myProjects", JSON.stringify(updatedProjects));
    
    setToast({ message: `✨ Project "${formData.title}" added successfully!`, type: "success" });
    
    // Reset form
    setFormData({
      title: "",
      category: "Residential",
      status: "in-progress",
      progress: 0,
      startDate: "",
      dueDate: "",
      designer: "",
      description: "",
      budget: "",
      spent: "",
      icon: "📁"
    });
    setShowModal(false);
  };

  const handleDeleteProject = (id, title) => {
    if (!confirm("Delete this project?")) return;
    const updatedProjects = projects.filter(p => p.id !== id);
    setProjects(updatedProjects);
    localStorage.setItem("myProjects", JSON.stringify(updatedProjects));
    setToast({ message: `🗑️ Project "${title}" deleted!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  const getStatusColor = (status) => {
    return status === "completed" ? "completed" : "in-progress";
  };

  return (
    <div className="projects-container">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <div className="projects-header">
        <div className="header-content">
          <h1>My Projects</h1>
          <p>Track and manage all your interior design projects</p>
        </div>
        <button className="btn-new-project" onClick={() => setShowModal(true)}>+ New Project</button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Project</h2>
            <form onSubmit={handleAddProject} className="project-form">
              <div className="form-row">
                <input type="text" name="title" placeholder="Project Title" value={formData.title} onChange={handleChange} required />
              </div>
              
              <div className="emoji-selector">
                <label>Select Project Icon</label>
                <div className="emoji-grid">
                  <button type="button" className={`emoji-btn ${formData.icon === '🛏️' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🛏️'})}>🛏️</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '🛋️' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🛋️'})}>🛋️</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '🍳' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🍳'})}>🍳</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '🛕' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🛕'})}>🛕</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '🏢' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🏢'})}>🏢</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '🏠' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🏠'})}>🏠</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '🎨' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '🎨'})}>🎨</button>
                  <button type="button" className={`emoji-btn ${formData.icon === '✨' ? 'active' : ''}`} onClick={() => setFormData({...formData, icon: '✨'})}>✨</button>
                </div>
                <div className="form-row">
                  <input type="text" name="icon" placeholder="Or type custom emoji" value={formData.icon} onChange={handleChange} maxLength="2" />
                </div>
              </div>

              <div className="form-row">
                <select name="category" value={formData.category} onChange={handleChange}>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Office</option>
                </select>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="form-row">
                <input type="number" name="progress" placeholder="Progress %" min="0" max="100" value={formData.progress} onChange={handleChange} />
              </div>
              <div className="form-row">
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
                <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <input type="text" name="designer" placeholder="Designer Name" value={formData.designer} onChange={handleChange} required />
              </div>
              <textarea name="description" placeholder="Project Description" rows="3" value={formData.description} onChange={handleChange} />
              <div className="form-row">
                <input type="text" name="budget" placeholder="Budget (e.g., $5,000)" value={formData.budget} onChange={handleChange} required />
                <input type="text" name="spent" placeholder="Amount Spent (e.g., $3,250)" value={formData.spent} onChange={handleChange} />
              </div>
              <div className="modal-buttons">
                <button type="submit" className="btn-submit">Add Project</button>
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="projects-stats">
        <div className="stat">
          <div className="stat-number">{projects.length}</div>
          <div className="stat-label">Total Projects</div>
        </div>
        <div className="stat">
          <div className="stat-number">{projects.filter(p => p.status === "in-progress").length}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat">
          <div className="stat-number">{projects.filter(p => p.status === "completed").length}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="filter-tabs">
        <button className={`tab-btn ${filterTab === "all" ? "active" : ""}`} onClick={() => setFilterTab("all")}>All Projects</button>
        <button className={`tab-btn ${filterTab === "in-progress" ? "active" : ""}`} onClick={() => setFilterTab("in-progress")}>In Progress</button>
        <button className={`tab-btn ${filterTab === "completed" ? "active" : ""}`} onClick={() => setFilterTab("completed")}>Completed</button>
      </div>

      <div className="projects-grid">
        {projects.filter(p => {
          if (filterTab === "all") return true;
          return p.status === filterTab;
        }).map((project) => (
          <div key={project.id} className={`project-card ${getStatusColor(project.status)}`}>
            <div className="card-header">
              <div className="project-icon">{project.icon}</div>
              <span className={`status-badge ${project.status}`}>
                {project.status === "completed" ? "✓ Completed" : "In Progress"}
              </span>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-category">{project.category}</p>
            <div className="progress-section">
              <div className="progress-header">
                <span className="progress-label">Progress</span>
                <span className="progress-percent">{project.progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
              </div>
            </div>
            <div className="project-details">
              <div className="detail-item">
                <span className="detail-label">Designer</span>
                <span className="detail-value">{project.designer}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Start Date</span>
                <span className="detail-value">{project.startDate}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Due Date</span>
                <span className="detail-value">{project.dueDate}</span>
              </div>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="budget-info">
              <div className="budget-item">
                <span className="budget-label">Budget</span>
                <span className="budget-value">{project.budget}</span>
              </div>
              <div className="budget-item">
                <span className="budget-label">Spent</span>
                <span className="budget-value spent">{project.spent}</span>
              </div>
            </div>
            <div className="card-footer">
              <button className="btn-view" onClick={() => setSelectedProject(project)}>View Details</button>
              <button className="btn-delete" onClick={() => handleDeleteProject(project.id, project.title)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="details-header">
              <div style={{ fontSize: '3rem' }}>{selectedProject.icon}</div>
              <h2>{selectedProject.title}</h2>
              <span className={`status-badge ${selectedProject.status}`}>
                {selectedProject.status === "completed" ? "✓ Completed" : "In Progress"}
              </span>
            </div>

            <div className="details-content">
              <section className="detail-section">
                <h3>Project Information</h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="detail-label">Category</span>
                    <span className="detail-value">{selectedProject.category}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Designer</span>
                    <span className="detail-value">{selectedProject.designer}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Start Date</span>
                    <span className="detail-value">{selectedProject.startDate}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Due Date</span>
                    <span className="detail-value">{selectedProject.dueDate}</span>
                  </div>
                </div>
              </section>

              <section className="detail-section">
                <h3>Progress</h3>
                <div className="progress-section">
                  <div className="progress-header">
                    <span className="progress-label">Overall Progress</span>
                    <span className="progress-percent">{selectedProject.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${selectedProject.progress}%` }}></div>
                  </div>
                </div>
              </section>

              <section className="detail-section">
                <h3>Description</h3>
                <p className="detail-description">{selectedProject.description}</p>
              </section>

              <section className="detail-section">
                <h3>Budget</h3>
                <div className="budget-details">
                  <div className="budget-item">
                    <span className="budget-label">Total Budget</span>
                    <span className="budget-value">{selectedProject.budget}</span>
                  </div>
                  <div className="budget-item">
                    <span className="budget-label">Amount Spent</span>
                    <span className="budget-value spent">{selectedProject.spent}</span>
                  </div>
                  <div className="budget-item">
                    <span className="budget-label">Remaining</span>
                    <span className="budget-value remaining">Calculate</span>
                  </div>
                </div>
              </section>
            </div>

            <button className="btn-close" onClick={() => setSelectedProject(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProjects;