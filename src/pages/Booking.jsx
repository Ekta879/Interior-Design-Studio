import { useState, useEffect } from "react";
import "./Booking.css";
import Toast from "../Components/Toast";

const Booking = () => {
  const [bookings, setBookings] = useState([]);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    projectType: "Residential",
    clientName: "",
    email: "",
    phone: "",
    description: ""
  });

  // Load bookings from localStorage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem("bookings");
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.clientName || !formData.email || !formData.phone) {
      alert("Please fill all required fields");
      return;
    }

    const newBooking = {
      id: Date.now(),
      ...formData,
      status: "Pending",
      bookingDate: new Date().toISOString().split("T")[0]
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    
    setToast({ message: `✨ Booking created for ${formData.clientName}!`, type: "success" });
    setFormData({ date: "", time: "", projectType: "Residential", clientName: "", email: "", phone: "", description: "" });
  };

  const handleCancel = (id, clientName) => {
    if (!confirm("Cancel this booking?")) return;
    const updatedBookings = bookings.filter(b => b.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    setToast({ message: `🗑️ Booking for "${clientName}" cancelled!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  return (
    <div className="booking-page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <div className="booking-container">
        <h1 className="booking-title">Book Appointment</h1>
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Your Information</h3>
            <input
              type="text"
              name="clientName"
              placeholder="Your Name"
              value={formData.clientName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-section">
            <h3>Appointment Details</h3>
            <label>Select Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <label>Select Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />

            <label>Project Type</label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
            >
              <option>Residential</option>
              <option>Commercial</option>
              <option>Office Space</option>
              <option>Consultation</option>
            </select>
          </div>

          <div className="form-section">
            <label>Project Description (Optional)</label>
            <textarea
              name="description"
              placeholder="Tell us about your project..."
              rows="4"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-btn">Book Now</button>
        </form>
      </div>

      {bookings.length > 0 && (
        <div className="bookings-section">
          <h2>Your Bookings ({bookings.length})</h2>
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3>{booking.clientName}</h3>
                  <span className={`status ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="booking-details">
                  <p><strong>Date:</strong> {booking.date}</p>
                  <p><strong>Time:</strong> {booking.time}</p>
                  <p><strong>Project Type:</strong> {booking.projectType}</p>
                  <p><strong>Email:</strong> {booking.email}</p>
                  <p><strong>Phone:</strong> {booking.phone}</p>
                  {booking.description && <p><strong>Description:</strong> {booking.description}</p>}
                  <p className="booking-date"><small>Booked on: {booking.bookingDate}</small></p>
                </div>
                <button
                  className="cancel-btn"
                  onClick={() => handleCancel(booking.id, booking.clientName)}
                >
                  Cancel Booking
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;