
import { useState } from "react";

import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarDays,
  BarChart3,
  X,
  ChevronUp,
  UserCircle,
  ShieldCheck,
  Settings,
  Mail
} from "lucide-react";

function Sidebar({ currentPage, onNavigate, isOpen, onClose }) {

  const [showAdminProfile, setShowAdminProfile] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Courses", icon: BookOpen },
    { name: "Attendance", icon: CalendarDays },
    { name: "Reports", icon: BarChart3 }
  ];

  function handleNavigate(page) {
    onNavigate(page);
    onClose();
  }

  function toggleAdminProfile() {
    setShowAdminProfile((prev) => !prev);
  }

  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

      <div className="brand">
        <GraduationCap size={30} />
        <h2>Campusly<span>.</span></h2>

        <button
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      <p className="menu-title">WORKSPACE</p>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.name}
            className={`menu-item ${
              currentPage === item.name ? "active" : ""
            }`}
            role="button"
            tabIndex={0}
            aria-current={
              currentPage === item.name ? "page" : undefined
            }
            onClick={() => handleNavigate(item.name)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleNavigate(item.name);
              }
            }}
          >
            <Icon size={19} />
            {item.name}
          </div>
        );
      })}

      {/* ADMIN PROFILE */}
      <div className="sidebar-profile-section">

        <button
          className="sidebar-profile"
          onClick={toggleAdminProfile}
          aria-expanded={showAdminProfile}
        >
          <div className="profile-avatar">VC</div>

          <div className="sidebar-profile-info">
            <strong>Venkateswara</strong>
            <small>Administrator</small>
          </div>

          <ChevronUp
            size={17}
            className={`sidebar-profile-arrow ${
              showAdminProfile ? "profile-arrow-open" : ""
            }`}
          />
        </button>

        {showAdminProfile && (
          <div className="sidebar-admin-card">

            <div className="sidebar-admin-card-header">
              <div className="profile-large-avatar">VC</div>

              <div>
                <h3>Venkateswara</h3>
                <p>Campusly Admin</p>
              </div>
            </div>

            <div className="sidebar-admin-details">

              <div className="sidebar-admin-detail">
                <UserCircle size={17} />
                <div>
                  <small>Account</small>
                  <strong>Admin</strong>
                </div>
              </div>

              <div className="sidebar-admin-detail">
                <ShieldCheck size={17} />
                <div>
                  <small>Role</small>
                  <strong>Administrator</strong>
                </div>
              </div>

              <div className="sidebar-admin-detail">
                <Settings size={17} />
                <div>
                  <small>Workspace</small>
                  <strong>Campusly Management</strong>
                </div>
              </div>

            </div>

            <div className="sidebar-admin-status">
              <span></span>
              Admin Account Active
            </div>

          </div>
        )}

      </div>

    </aside>
  );
}

export default Sidebar;
