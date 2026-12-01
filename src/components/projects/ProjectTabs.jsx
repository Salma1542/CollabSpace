import { NavLink } from "react-router-dom";
import "../../styles/project-tabs.css";
export default function ProjectTabs({ projectId }) {
  return (
    <div className="project-tabs">
      <NavLink to={`/projects/${projectId}`} end>
        Overview
      </NavLink>

      <NavLink to={`/projects/${projectId}/tasks`}>
        Tasks
      </NavLink>

      <NavLink to={`/projects/${projectId}/teams`}>
        Teams
      </NavLink>

      <NavLink to={`/projects/${projectId}/files`}>
        Files
      </NavLink>
    </div>
  );
}