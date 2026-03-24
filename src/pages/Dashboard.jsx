import React from 'react';
import { Outlet } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>
      <nav className="dashboard-nav">
        <ul>
          <li><a href="/dashboard">Overview</a></li>
          <li><a href="/dashboard/settings">Settings</a></li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}

export default Dashboard;
