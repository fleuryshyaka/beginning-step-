import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import UserProfile from './pages/UserProfile';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/DashboardOverview';
import DashboardSettings from './pages/DashboardSettings';
import RedirectPage from './pages/RedirectPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div id="app">
        <nav className="nav "   >
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/user/1">User Profile (ID: 1)</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/redirect">Redirect</a></li>
          </ul>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/user/:userId" element={<UserProfile />} />
            <Route path="/dashboard" element={<Dashboard />}>
              <Route index element={<DashboardOverview />} />
              <Route path="settings" element={<DashboardSettings />} />
            </Route>
            <Route path="/redirect" element={<Navigate to="/about" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
