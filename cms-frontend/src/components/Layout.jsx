import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/hero", label: "Home / Hero" },
  { to: "/categories", label: "Participant categories" },
  { to: "/get-involved", label: "Get involved" },
  { to: "/about", label: "About pages" },
  { to: "/resources", label: "Resources" },
  { to: "/blog", label: "News & Updates" },
  { to: "/donate", label: "Donate page" },
  { to: "/contact", label: "Contact & footer" },
];

export default function Layout() {
  const { username, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="sidebar-brand-mark">AC</span>
          <div>
            <div className="sidebar-brand-title">ACYM CMS</div>
            <div className="sidebar-brand-subtitle">Content admin</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => "sidebar-link" + (isActive ? " active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <NavLink to="/account" className={({ isActive }) => "sidebar-user" + (isActive ? " active" : "")}>
            {username}
          </NavLink>
          <button type="button" className="btn-link" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>
      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
}
