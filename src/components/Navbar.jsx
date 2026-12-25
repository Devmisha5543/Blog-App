import { NavLink, Link } from "react-router";
import { BookOpen, PenSquare, Home, Info, Moon, Sun } from "lucide-react";

function Navbar({ dark, onToggle }) {
  const getLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-emerald-700 text-white shadow-sm dark:bg-emerald-600"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white dark:bg-emerald-600">
            <BookOpen className="h-4 w-4" />
          </span>
          DevBlog
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={getLinkClass}>
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">Home</span>
          </NavLink>
          <NavLink to="/new" className={getLinkClass}>
            <PenSquare className="h-4 w-4" />
            <span className="hidden sm:inline">New Post</span>
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            <Info className="h-4 w-4" />
            <span className="hidden sm:inline">About</span>
          </NavLink>
          <button
            type="button"
            onClick={onToggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
