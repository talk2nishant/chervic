import React from "react";
import { NavLink } from "react-router";
import {
  FiGrid,
  FiList,
  FiBarChart2,
  FiSettings,
  FiChevronDown,
} from "react-icons/fi";



import "./Sidebar.css";

const Sidebar = ({ onNavigate }) => {
  const navigationItems = [
    {
      label: "Dashboard",
      path: "/",
      icon: FiGrid,
    }, 
  ];

  return (
    <aside className="app-sidebar">
      {/* logo */}
      <div className="app-logo">
        <div className="app-logo-icon">TF</div> 
        <span className="app-logo-text">TaskFlow</span>
      </div>

      {/* navigation menu */}
      <nav className="app-navigation" aria-label="Main navigation">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={label}
            to={path}
            end={path === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              `navigation-item ${isActive ? "active" : ""}`
            }
          >
            <Icon className="navigation-icon" size={21} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* user profile */}
      <div className="sidebar-profile">
        <div className="profile-avatar">JD</div> 
        <div className="profile-info">
          <span className="profile-name">John Doe</span>
          <span className="profile-email">john@example.com</span>
        </div> 
        <FiChevronDown className="profile-chevron" size={18} />
      </div>
    </aside>
  );
};

export default Sidebar;