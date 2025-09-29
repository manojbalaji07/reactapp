import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar({ user, onLogout }) {
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleLogout = () => {
    setShowUserMenu(false);
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1 className="navbar-title">
          <span className="brand-icon">🎫</span>
          SupportDesk
        </h1>
        <span className="brand-subtitle">Professional Ticket Management</span>
      </div>
      
      <div className="navbar-center">
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive("/") ? "nav-link-active" : ""}`}
          >
            <span className="nav-icon">🏠</span>
            Dashboard
          </Link>
          <Link 
            to="/tickets" 
            className={`nav-link ${isActive("/tickets") ? "nav-link-active" : ""}`}
          >
            <span className="nav-icon">📋</span>
            Tickets
          </Link>
          <Link 
            to="/tickets/new" 
            className={`nav-link nav-link-create ${isActive("/tickets/new") ? "nav-link-active" : ""}`}
          >
            <span className="nav-icon">✨</span>
            Create New
          </Link>
        </div>
      </div>

      {user && (
        <div className="navbar-user">
          <div className="user-info">
            <span className="user-greeting">Welcome back,</span>
            <span className="user-name">{user.name}</span>
          </div>
          
          <div className="user-menu">
            <button 
              className="user-avatar"
              onClick={() => setShowUserMenu(!showUserMenu)}
              title="User Menu"
            >
              <span className="avatar-text">{user.name.charAt(0).toUpperCase()}</span>
              <span className="dropdown-arrow">▼</span>
            </button>
            
            {showUserMenu && (
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <div className="user-avatar-large">
                    <span>{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="user-details">
                    <div className="user-name-large">{user.name}</div>
                    <div className="user-email">{user.email}</div>
                  </div>
                </div>
                
                <div className="dropdown-divider"></div>
                
                <div className="dropdown-menu">
                  <button className="dropdown-item">
                    <span className="item-icon">⚙️</span>
                    Settings
                  </button>
                  <button className="dropdown-item logout-item" onClick={handleLogout}>
                    <span className="item-icon">🚪</span>
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;