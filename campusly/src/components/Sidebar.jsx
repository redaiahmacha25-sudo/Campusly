
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarDays,
  BarChart3,
  X
} from "lucide-react";

function Sidebar({ currentPage, onNavigate, isOpen, onClose }) {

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

      <div className="sidebar-profile">
        <div className="profile-avatar">VC</div>

        <div>
          <strong>Venkateswara</strong>
          <small>Administrator</small>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
