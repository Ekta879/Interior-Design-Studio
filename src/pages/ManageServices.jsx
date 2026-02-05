import "./ManageServices.css";
import { useState, useMemo } from "react";
import villaImage from "../assets/Interior design background.jpg";
import Toast from "../Components/Toast";

const initialServices = [
  { id: 1, title: "Residential Design", desc: "Full home design + styling", price: "$2,500", duration: "4-6 weeks", image: villaImage },
  { id: 2, title: "Color Consulting", desc: "Expert palette and finish selection", price: "$350", duration: "1-2 days", image: villaImage },
  { id: 3, title: "Commercial Fitout", desc: "Office and retail design", price: "$6,800", duration: "8-12 weeks", image: villaImage },
];

const ManageServices = () => {
  const [services, setServices] = useState(initialServices);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(null);

  const filtered = useMemo(() => {
    if (!query) return services;
    const q = query.toLowerCase();
    return services.filter(
      (s) => s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
    );
  }, [services, query]);

  const handleAdd = () => {
    const title = prompt("Service title:");
    if (!title) return;
    const id = Date.now();
    setServices([{ id, title, desc: "New service", price: "TBD", duration: "TBD", image: villaImage }, ...services]);
    setToast({ message: `✨ Service "${title}" added successfully!`, type: "success" });
  };

  const handleDelete = (id, title) => {
    if (!confirm("Delete this service?")) return;
    setServices(services.filter((s) => s.id !== id));
    setToast({ message: `🗑️ Service "${title}" deleted successfully!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  return (
    <div className="manage-services">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <div className="header-card">
        <div>
          <h1>Manage Services</h1>
          <p className="muted">Add, edit, or delete services offered by your studio.</p>
        </div>
        <div className="header-actions">
          <input
            className="search"
            placeholder="Search services..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn add" onClick={handleAdd}>+ Add Service</button>
        </div>
      </div>

      <div className="services-grid">
        {filtered.map((s) => (
          <div className="service-card" key={s.id}>
            <div className="thumb"><img src={s.image} alt={s.title} /></div>
            <div className="service-body">
              <h3>{s.title}</h3>
              <p className="desc">{s.desc}</p>
              <div className="meta">{s.price} • {s.duration}</div>
              <div className="card-actions">
                <button className="btn outline">Edit</button>
                <button className="btn danger" onClick={() => handleDelete(s.id, s.title)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageServices;