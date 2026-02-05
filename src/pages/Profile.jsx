import { useState, useEffect } from "react";
import "./Profile.css";
import Toast from "../Components/Toast";

const Profile = () => {
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "Other"
  });
  const [toast, setToast] = useState(null);

  // Load profile data from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!profileData.name || !profileData.email || !profileData.phone) {
      alert("Please fill all fields");
      return;
    }

    // Save to localStorage
    localStorage.setItem("userProfile", JSON.stringify(profileData));
    setToast({ message: `✅ Profile updated! Welcome back, ${profileData.name}!`, type: "success" });
  };

  const closeToast = () => setToast(null);

  return (
    <div className="profile-container">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      
      <form className="profile-form" onSubmit={handleSubmit}>
        <h2 className="profile-title">Profile Settings</h2>
        <label>Full Name</label>
        <div className="input-wrapper">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={profileData.name}
            onChange={handleChange}
            required
          />
          <i className="fas fa-user"></i>
        </div>

        <label>Email</label>
        <div className="input-wrapper">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={profileData.email}
            onChange={handleChange}
            required
          />
          <i className="fas fa-envelope"></i>
        </div>

        <label>Phone</label>
        <div className="input-wrapper">
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={profileData.phone}
            onChange={handleChange}
            required
          />
          <i className="fas fa-phone"></i>
        </div>

        <label>Gender</label>
        <div className="input-wrapper">
          <select
            name="gender"
            value={profileData.gender}
            onChange={handleChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <i className="fas fa-user-circle"></i>
        </div>

        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;