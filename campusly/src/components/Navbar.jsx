
import { useState, useEffect } from "react";

import {
  Bell,
  Menu,
  LogOut,
  UserPlus,
  CalendarCheck,
  Info,
  CheckCheck,
  Trash2,
  X,
  Sun,
  Moon,
  UserCircle,
  ShieldCheck,
  ChevronDown,
  Settings,
  Pencil
} from "lucide-react";

function Navbar({
  onMenuClick,
  onLogout,
  isDarkMode,
  onToggleTheme
}) {

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to Campusly!",
      message: "Admin dashboard is ready to use.",
      time: "Just now",
      icon: Info,
      read: false
    },
    {
      id: 2,
      title: "Student Management",
      message: "You can manage student registrations here.",
      time: "Recently",
      icon: UserPlus,
      read: false
    },
    {
      id: 3,
      title: "Attendance Module",
      message: "Check daily student attendance.",
      time: "Recently",
      icon: CalendarCheck,
      read: true
    }
  ]);

  // SMART NOTIFICATIONS
  useEffect(() => {

    function handleNewNotification(event) {

      const newNotification = {
        ...event.detail,
        icon:
          event.detail.title === "Student Updated"
            ? Pencil
            : event.detail.title === "Student Deleted"
            ? Trash2
            : UserPlus,
        read: false
      };

      setNotifications((prev) => [
        newNotification,
        ...prev
      ]);

    }

    window.addEventListener(
      "campusly-notification",
      handleNewNotification
    );

    return () => {
      window.removeEventListener(
        "campusly-notification",
        handleNewNotification
      );
    };

  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  function markAllAsRead() {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true
      }))
    );
  }

  function clearAllNotifications() {
    setNotifications([]);
  }

  function toggleProfile() {
    setShowProfile((prev) => !prev);
    setShowNotifications(false);
  }

  function toggleNotifications() {
    setShowNotifications((prev) => !prev);
    setShowProfile(false);
  }

  // Mark individual notification as read
  function markAsRead(id) {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  return (
    <header className="navbar">

      <div className="navbar-left">

        <button
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={23} />
        </button>

        <div>
          <span>Workspace / </span>
          <strong>Student Management</strong>
        </div>

      </div>

      <div className="nav-right">

        {/* DARK MODE */}
        <button
          className="theme-toggle-button"
          onClick={onToggleTheme}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* NOTIFICATIONS */}
        <div className="notification-wrapper">

          <button
            className="notification-button"
            onClick={toggleNotifications}
            aria-label="Notifications"
          >
            <Bell size={21} />

            {unreadCount > 0 && (
              <span className="notification-badge">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (

            <div className="notification-dropdown">

              <div className="notification-header">

                <div>
                  <h3>Notifications</h3>
                  <p>
                    You have {unreadCount} unread notifications
                  </p>
                </div>

                <button
                  className="notification-close"
                  onClick={() => setShowNotifications(false)}
                >
                  <X size={18} />
                </button>

              </div>

              <div className="notification-actions">

                <button onClick={markAllAsRead}>
                  <CheckCheck size={15} />
                  Mark all as read
                </button>

                <button onClick={clearAllNotifications}>
                  <Trash2 size={15} />
                  Clear all
                </button>

              </div>

              <div className="notification-list">

                {notifications.length === 0 ? (

                  <div className="empty-notifications">
                    <Bell size={30} />
                    <p>No notifications available</p>
                  </div>

                ) : (

                  notifications.map((notification) => {

                    const Icon = notification.icon || Info;

                    return (
                      <div
                        key={notification.id}
                        className={`notification-item ${
                          !notification.read ? "unread" : ""
                        }`}
                        onClick={() => markAsRead(notification.id)}
                        style={{ cursor: "pointer" }}
                      >

                        <div className="notification-icon">
                          <Icon size={19} />
                        </div>

                        <div className="notification-content">
                          <h4>{notification.title}</h4>
                          <p>{notification.message}</p>
                          <span>{notification.time}</span>
                        </div>

                        {!notification.read && (
                          <span className="unread-dot"></span>
                        )}

                      </div>
                    );

                  })

                )}

              </div>

            </div>

          )}

        </div>

        {/* ADMIN PROFILE */}
        <div className="profile-wrapper">

          <button
            className="profile-trigger"
            onClick={toggleProfile}
            aria-label="Open admin profile"
          >
            <div className="profile-avatar">VC</div>
            <ChevronDown size={15} />
          </button>

          {showProfile && (

            <div className="profile-dropdown">

              <div className="profile-dropdown-header">

                <div className="profile-large-avatar">
                  VC
                </div>

                <div>
                  <h3>Campusly Admin</h3>
                  <p>Administrator</p>
                </div>

              </div>

              <div className="profile-details">

                <div className="profile-detail-item">
                  <UserCircle size={17} />
                  <div>
                    <span>Account</span>
                    <strong>Admin</strong>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <ShieldCheck size={17} />
                  <div>
                    <span>Role</span>
                    <strong>Administrator</strong>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <Settings size={17} />
                  <div>
                    <span>Workspace</span>
                    <strong>Campusly Management</strong>
                  </div>
                </div>

              </div>

              <button
                className="profile-logout-button"
                onClick={onLogout}
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>

          )}

        </div>

        {/* LOGOUT */}
        <button
          className="logout-button"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>

      </div>

    </header>
  );
}

export default Navbar;
