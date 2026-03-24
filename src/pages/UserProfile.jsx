import React from 'react';
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { userId } = useParams();

  return (
    <div className="page">
      <h1>User Profile</h1>
      <p>User ID: {userId}</p>
      <div className="card">
        <h2>Profile Information</h2>
        <p>View and edit your personal details here.</p>
        <button>Edit Profile</button>
      </div>
      <div className="card">
        <h2>Account Settings</h2>
        <p>Manage your account preferences and privacy settings.</p>
        <button>Account Settings</button>
      </div>
    </div>
  );
}

export default UserProfile;
