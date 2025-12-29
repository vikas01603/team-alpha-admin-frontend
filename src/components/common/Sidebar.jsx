import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Team Alpha</h2>

      <nav className="sidebar-nav">
        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/crm">CRM</NavLink>
        <NavLink to="/admin/gallery">Smart Gallery</NavLink>
        <NavLink to="/admin/finance">Finance</NavLink>
        <NavLink to="/admin/calendar">Calendar</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
