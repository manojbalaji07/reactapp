import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ filters, setFilters }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      {/* Navigation Links */}
      <div className="sidebar-section">
        <h2>🧭 Navigation</h2>
        <div className="sidebar-nav">
          <Link 
            to="/" 
            className={`sidebar-nav-link ${isActive('/') ? 'active' : ''}`}
          >
            🏠 Home
          </Link>
          <Link 
            to="/dashboard" 
            className={`sidebar-nav-link ${isActive('/dashboard') ? 'active' : ''}`}
          >
            📊 Dashboard
          </Link>
          <Link 
            to="/tickets" 
            className={`sidebar-nav-link ${isActive('/tickets') ? 'active' : ''}`}
          >
            🎫 All Tickets
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="sidebar-section">
        <h2>⚡ Quick Actions</h2>
        <Link
          to="/tickets/new"
          className="sidebar-cta-button"
        >
          <span className="sidebar-cta-icon">➕</span>
          Create New Ticket
        </Link>
      </div>

      {/* Filters */}
      {location.pathname === '/tickets' && (
        <div className="sidebar-section">
          <h2>🔍 Filters</h2>
          
          {/* Status filter */}
          <div className="sidebar-filter-group">
            <label className="sidebar-filter-label">
              <span className="filter-icon">🔄</span>
              Status
            </label>
            <select
              className="sidebar-filter-select"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="ALL">🌐 All Statuses</option>
              <option value="OPEN">🔴 Open</option>
              <option value="IN_PROGRESS">🟡 In Progress</option>
              <option value="RESOLVED">🟢 Resolved</option>
              <option value="CLOSED">⚫ Closed</option>
            </select>
          </div>

          {/* Priority filter */}
          <div className="sidebar-filter-group">
            <label className="sidebar-filter-label">
              <span className="filter-icon">⚡</span>
              Priority
            </label>
            <select
              className="sidebar-filter-select"
              value={filters.priority}
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            >
              <option value="ALL">🎯 All Priorities</option>
              <option value="LOW">🟢 Low</option>
              <option value="MEDIUM">🟡 Medium</option>
              <option value="HIGH">🔴 High</option>
            </select>
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => setFilters({ status: "ALL", priority: "ALL" })}
            className="sidebar-reset-button"
          >
            🔄 Reset Filters
          </button>
        </div>
      )}

      {/* Stats Summary */}
      <div className="sidebar-section">
        <h2>📈 Quick Stats</h2>
        <div className="sidebar-stats">
          <div className="sidebar-stat-item">
            <div className="stat-value">--</div>
            <div className="stat-label">Total Tickets</div>
          </div>
          <div className="sidebar-stat-item">
            <div className="stat-value">--</div>
            <div className="stat-label">Open Issues</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
