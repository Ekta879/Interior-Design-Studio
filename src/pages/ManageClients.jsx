import { useState } from "react";
import "./ManageClients.css";
import Toast from "../Components/Toast";

const ManageClients = () => {
  const [clients, setClients] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "+1-234-567-8900",
      projectCount: 3,
      status: "Active",
      joinDate: "2025-01-15"
    },
    {
      id: 2,
      name: "Sarah Smith",
      email: "sarah@example.com",
      phone: "+1-987-654-3210",
      projectCount: 2,
      status: "Active",
      joinDate: "2025-02-20"
    },
    {
      id: 3,
      name: "Michael Johnson",
      email: "michael@example.com",
      phone: "+1-555-666-7777",
      projectCount: 1,
      status: "Inactive",
      joinDate: "2024-12-10"
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleAddClient = (e) => {
    e.preventDefault();
    const newClient = {
      id: clients.length + 1,
      ...formData,
      projectCount: 0,
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0]
    };
    setClients([...clients, newClient]);
    setToast({ message: `✨ Client "${formData.name}" added successfully!`, type: "success" });
    setFormData({ name: "", email: "", phone: "" });
    setShowForm(false);
  };

  const handleDeleteClient = (id, name) => {
    if (!confirm("Are you sure?")) return;
    setClients(clients.filter(client => client.id !== id));
    setToast({ message: `🗑️ Client "${name}" deleted successfully!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  return (
    <div className="manage-clients">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <h1>Manage Clients</h1>
      <p>View, add, and manage client information.</p>
      
      <button className="add-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "+ Add New Client"}
      </button>

      {showForm && (
        <form className="client-form" onSubmit={handleAddClient}>
          <input
            type="text"
            placeholder="Client Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
          <button type="submit">Add Client</button>
        </form>
      )}

      <div className="clients-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Projects</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>#{client.id}</td>
                <td>{client.name}</td>
                <td>{client.email}</td>
                <td>{client.phone}</td>
                <td>{client.projectCount}</td>
                <td>
                  <span className={`status ${client.status.toLowerCase()}`}>
                    {client.status}
                  </span>
                </td>
                <td>{client.joinDate}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDeleteClient(client.id, client.name)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageClients;
