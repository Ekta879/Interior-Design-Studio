import "./AdminProfile.css";
import { useState } from "react";

const AdminProfile = () => {
  const [profile, setProfile] = useState({ name: "Studio Admin", email: "admin@designspace.com", studio: "DesignSpace", gender: "male" });

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });
  const handleSave = (e) => { e.preventDefault(); alert("Profile saved (mock)"); };

  return (
    <div className="admin-profile">
      <div className="profile-card">
        <div className="profile-left">
          <div className="avatar-large">
          DS
          <span className="avatar-icon">
            {profile.gender === "male" ? "👨" : "👩"}
          </span>
        </div>
        </div>
        <form className="profile-form" onSubmit={handleSave}>
          <h2>Admin Settings</h2>
          <label>Name</label>
          <input name="name" value={profile.name} onChange={handleChange} />
          <label>Email</label>
          <input name="email" value={profile.email} onChange={handleChange} />
          <label>Studio Name</label>
          <input name="studio" value={profile.studio} onChange={handleChange} />
          <label>Gender</label>
          <select name="gender" value={profile.gender} onChange={handleChange}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <div className="form-actions">
            <button className="btn" type="submit">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProfile;