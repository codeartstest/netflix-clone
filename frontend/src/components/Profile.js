import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Profile.css';

function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1 className="profile-heading">Edit Profile</h1>
        <div className="profile-divider" />
        <div className="profile-body">
          <div className="profile-avatar-large">
            {user?.username ? user.username[0].toUpperCase() : 'U'}
          </div>
          <div className="profile-details">
            <div className="profile-field">
              <input
                type="text"
                className="profile-input"
                defaultValue={user?.username || ''}
                placeholder="Username"
              />
            </div>
            <div className="profile-field">
              <label className="profile-label">Language</label>
              <select className="profile-select">
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
              </select>
            </div>
            <div className="profile-field">
              <label className="profile-label">Maturity Settings</label>
              <div className="maturity-badge">All Maturity Ratings</div>
            </div>
            <div className="profile-field">
              <label className="profile-label">Autoplay controls</label>
              <div className="autoplay-option">
                <input type="checkbox" id="autoplay-episodes" defaultChecked />
                <label htmlFor="autoplay-episodes">Autoplay next episode in a series on all devices</label>
              </div>
              <div className="autoplay-option">
                <input type="checkbox" id="autoplay-previews" defaultChecked />
                <label htmlFor="autoplay-previews">Autoplay previews while browsing on all devices</label>
              </div>
            </div>
          </div>
        </div>
        <div className="profile-divider" />
        <div className="profile-actions">
          <button className="profile-btn save-btn">Save</button>
          <button className="profile-btn cancel-btn">Cancel</button>
          <button className="profile-btn delete-btn">Delete Profile</button>
        </div>
        <button className="signout-btn" onClick={logout}>Sign out of Netflix</button>
      </div>
    </div>
  );
}

export default Profile;