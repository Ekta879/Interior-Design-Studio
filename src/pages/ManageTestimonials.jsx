import { useState } from "react";
import "./ManageTestimonials.css";
import Toast from "../Components/Toast";

const ManageTestimonials = () => {
  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      clientName: "Emily Rodriguez",
      rating: 5,
      comment: "Exceptional design work! The team understood our vision perfectly and delivered beyond expectations.",
      status: "Approved",
      date: "2025-03-01"
    },
    {
      id: 2,
      clientName: "David Chen",
      rating: 4,
      comment: "Great service and professional team. Would work with them again.",
      status: "Approved",
      date: "2025-02-28"
    },
    {
      id: 3,
      clientName: "Lisa Martinez",
      rating: 5,
      comment: "Outstanding attention to detail and creativity. Highly recommended!",
      status: "Pending",
      date: "2025-03-03"
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    clientName: "",
    rating: 5,
    comment: ""
  });

  const handleAddTestimonial = (e) => {
    e.preventDefault();
    const newTestimonial = {
      id: testimonials.length + 1,
      ...formData,
      status: "Pending",
      date: new Date().toISOString().split("T")[0]
    };
    setTestimonials([...testimonials, newTestimonial]);
    setToast({ message: `⭐ Testimonial from "${formData.clientName}" added successfully!`, type: "success" });
    setFormData({ clientName: "", rating: 5, comment: "" });
    setShowForm(false);
  };

  const handleApprove = (id, clientName) => {
    setTestimonials(
      testimonials.map((t) =>
        t.id === id ? { ...t, status: "Approved" } : t
      )
    );
    setToast({ message: `✅ Testimonial from "${clientName}" approved!`, type: "success" });
  };

  const handleReject = (id, clientName) => {
    setTestimonials(
      testimonials.map((t) =>
        t.id === id ? { ...t, status: "Rejected" } : t
      )
    );
    setToast({ message: `❌ Testimonial from "${clientName}" rejected!`, type: "success" });
  };

  const handleDeleteTestimonial = (id, clientName) => {
    if (!confirm("Delete this testimonial?")) return;
    setTestimonials(testimonials.filter((t) => t.id !== id));
    setToast({ message: `🗑️ Testimonial from "${clientName}" deleted!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  const renderStars = (rating) => {
    return "⭐".repeat(rating);
  };

  return (
    <div className="manage-testimonials">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <h1>Manage Testimonials</h1>
      <p>View, approve, and manage client testimonials and reviews.</p>

      <button className="add-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "+ Add Testimonial"}
      </button>

      {showForm && (
        <form className="testimonial-form" onSubmit={handleAddTestimonial}>
          <input
            type="text"
            placeholder="Client Name"
            value={formData.clientName}
            onChange={(e) => setFormData({...formData, clientName: e.target.value})}
            required
          />
          <select
            value={formData.rating}
            onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
          >
            <option value={1}>1 Star</option>
            <option value={2}>2 Stars</option>
            <option value={3}>3 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={5}>5 Stars</option>
          </select>
          <textarea
            placeholder="Testimonial Comment"
            rows="4"
            value={formData.comment}
            onChange={(e) => setFormData({...formData, comment: e.target.value})}
            required
          />
          <button type="submit">Add Testimonial</button>
        </form>
      )}

      <div className="testimonials-list">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-header">
              <h3>{testimonial.clientName}</h3>
              <span className={`status ${testimonial.status.toLowerCase()}`}>
                {testimonial.status}
              </span>
            </div>
            <div className="testimonial-rating">
              {renderStars(testimonial.rating)}
            </div>
            <p className="testimonial-comment">{testimonial.comment}</p>
            <div className="testimonial-date">{testimonial.date}</div>
            <div className="testimonial-actions">
              {testimonial.status === "Pending" && (
                <>
                  <button className="approve-btn" onClick={() => handleApprove(testimonial.id, testimonial.clientName)}>
                    Approve
                  </button>
                  <button className="reject-btn" onClick={() => handleReject(testimonial.id, testimonial.clientName)}>
                    Reject
                  </button>
                </>
              )}
              <button className="delete-btn" onClick={() => handleDeleteTestimonial(testimonial.id, testimonial.clientName)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageTestimonials;
