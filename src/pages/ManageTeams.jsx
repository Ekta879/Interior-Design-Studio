import "./ManageTeams.css";
import { useState, useMemo } from "react";
import minimalistApt from "../assets/Minimalist bedroom.jpg";
import villaImage from "../assets/Interior design background.jpg";
import Toast from "../Components/Toast";

const initialTeam = [
  { id: 1, name: "Sarah Johnson", role: "Lead Designer", image: minimalistApt },
  { id: 2, name: "Michael Chen", role: "Commercial Specialist", image: villaImage },
  { id: 3, name: "Ava Patel", role: "Project Manager", image: minimalistApt },
];

const ManageTeams = () => {
  const [team, setTeam] = useState(initialTeam);
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [toast, setToast] = useState(null);
  const emptyMember = { id: null, name: "", role: "", image: "" };
  const [current, setCurrent] = useState(emptyMember);

  const filtered = useMemo(() => {
    if (!query) return team;
    const q = query.toLowerCase();
    return team.filter((m) => m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q));
  }, [team, query]);

  const openModal = (mode, member = null) => {
    setModalMode(mode);
    setCurrent(member ? { ...member } : { ...emptyMember });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrent(emptyMember);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!current.name) return alert("Name is required");
    if (modalMode === "add") {
      const id = Date.now();
      setTeam([{ ...current, id, image: current.image || villaImage }, ...team]);
      setToast({ message: `👤 Team member "${current.name}" added successfully!`, type: "success" });
    } else {
      setTeam(team.map((t) => (t.id === current.id ? current : t)));
      setToast({ message: `✏️ Team member "${current.name}" updated successfully!`, type: "success" });
    }
    closeModal();
  };

  const handleDelete = (id, name) => {
    if (!confirm("Remove this team member?")) return;
    setTeam(team.filter((t) => t.id !== id));
    setToast({ message: `🗑️ Team member "${name}" removed successfully!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  return (
    <div className="manage-team">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <div className="header-card">
        <div>
          <h1>Manage Team</h1>
          <p className="muted">Add, edit, or remove designers and staff.</p>
        </div>
        <div className="header-actions">
          <input className="search" placeholder="Search team..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn add" onClick={() => openModal("add")}>+ Add Member</button>
        </div>
      </div>

      <div className="team-grid">
        {filtered.map((m) => (
          <div className="member-card" key={m.id}>
            <div className="avatar"><img src={m.image} alt={m.name} /></div>
            <div className="member-body">
              <h3>{m.name}</h3>
              <p className="role">{m.role}</p>
              <div className="card-actions">
                <button className="btn outline" onClick={() => openModal("edit", m)}>Edit</button>
                <button className="btn danger" onClick={() => handleDelete(m.id, m.name)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{modalMode === "add" ? "Add Team Member" : "Edit Team Member"}</h3>
            <form onSubmit={handleSave} className="modal-form">
              <label>Name</label>
              <input value={current.name} onChange={(e) => setCurrent({ ...current, name: e.target.value })} />
              <label>Role</label>
              <input value={current.role} onChange={(e) => setCurrent({ ...current, role: e.target.value })} />
              <label>Image URL (optional)</label>
              <input value={current.image} onChange={(e) => setCurrent({ ...current, image: e.target.value })} placeholder="/assets/.. or https://..." />
              <div className="modal-actions">
                <button className="btn" type="submit">Save</button>
                <button className="btn outline" type="button" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTeams;