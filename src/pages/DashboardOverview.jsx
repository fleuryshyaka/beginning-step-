import React from 'react';

function DashboardOverview() {
  return (
    <div>
      <h2>Dashboard Overview</h2>
      <p>This is the overview section of the dashboard.</p>
      <div className="card">
        <h3>Statistics</h3>
        <p>Here you can view your key metrics and performance indicators.</p>
        <button>View Details</button>
      </div>
      <div className="card">
        <h3>Recent Activity</h3>
        <p>Check out the latest updates and activities in your account.</p>
        <button>View Activity</button>
      </div>
    </div>
  );
}

export default DashboardOverview;
