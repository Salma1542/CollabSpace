import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faBell,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
export default function DashboardNavbar() {
  return (
    <>
      <header className="dashboard-navbar">
        <h2 className="dashboard-logo">Collabspace</h2>

        <nav className="dashboard-nav-links">
           
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/chats">Chats</NavLink>
          <NavLink to="/meetings">Meetings</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
        <div className="dashboard-nav-actions">
          <div className="dashboard-search">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <input type="text" placeholder="Search" />
          </div>
          <button className="notification-button">
            <FontAwesomeIcon icon={faBell} />
          </button>
        </div>
        <div className="dashboard-user">
          <div className="user-info">
            <span>Mohamed Salah</span>
            <small>UI/UX</small>
          </div>
          <div className="user-avatar">MS</div>
        </div>
      </header>
    </>
  );
}
