
import { Bell, Menu } from "lucide-react";

function Navbar({ onMenuClick }) {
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
        <Bell size={20} />
        <div className="profile-avatar">VC</div>
      </div>

    </header>
  );
}

export default Navbar;
