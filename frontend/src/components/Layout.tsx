import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

const coreLinks = [
  { to: "/", label: "Landing Page" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/upload", label: "Upload & Review" },
  { to: "/review", label: "AI Code Review" },
  { to: "/docs", label: "Documentation" },
  { to: "/tests", label: "Generated Tests" },
];

const teamLinks = [
  { to: "/projects", label: "Projects Hub" },
  { to: "/team", label: "Team Members" },
  { to: "/github", label: "GitHub CI/CD" },
  { to: "/portfolio", label: "Dev Portfolio" },
];

const accountLinks = [
  { to: "/login", label: "Authentication" },
  { to: "/settings", label: "Settings" },
];

function Section({
  title,
  links,
}: {
  title: string;
  links: { to: string; label: string }[];
}) {
  return (
    <div className="nav-section">
      <p className="nav-title">{title}</p>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          {link.label}
        </NavLink>
      ))}
    </div>
  );
}

function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">DevReview</div>
        <Section title="CORE PLATFORM" links={coreLinks} />
        <Section title="WORKSPACE & COLLABORATION" links={teamLinks} />
        <Section title="USER & PREFERENCES" links={accountLinks} />
      </aside>

      <div className="main">
        <header className="topbar">
          <span className="breadcrumb">Workspace</span>
          <button className="primary-btn">+ New Review</button>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
