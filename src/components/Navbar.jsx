import { NavLink, Link } from "react-router";
import { BookOpen, PenSquare, Home, Info, Moon, Sun } from "lucide-react";

function Navbar({ dark, onToggle }) {
  const getLinkClass = ({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`;

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-icon"><BookOpen className="icon-small" /></span>
          Blog
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end className={getLinkClass}>
            <Home className="icon-small" />
            <span className="nav-label">Home</span>
          </NavLink>
          <NavLink to="/new" className={getLinkClass}>
            <PenSquare className="icon-small" />
            <span className="nav-label">New Post</span>
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            <Info className="icon-small" />
            <span className="nav-label">About</span>
          </NavLink>
          <button
            type="button"
            onClick={onToggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="theme-toggle"
          >
            {dark ? <Sun className="icon-small" /> : <Moon className="icon-small" />}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
