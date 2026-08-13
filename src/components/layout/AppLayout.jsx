import React, { useState } from "react";
import { Outlet } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";

import "./AppLayout.css";
import Sidebar from "./Sidebar";

const AppLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
      setIsSidebarOpen((prev) => !prev);
    };
  
    const closeSidebar = () => {
      setIsSidebarOpen(false);
    };

  return (
    <div className="app-layout">
      {/* header */}
      <header className="mobile-header">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={toggleSidebar}
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
        >
          {isSidebarOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        <div className="mobile-logo">
          <div className="mobile-logo-icon">TF</div>
          <span>TaskFlow</span>
        </div>
      </header>

    {/* sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/*  sidebar */}
      <div className={isSidebarOpen ? "sidebar-wrapper open" : "sidebar-wrapper"}>
        <Sidebar onNavigate={closeSidebar} />
      </div>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;