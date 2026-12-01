import { useEffect, useState } from "react";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import CreateProjectModal from "../../components/projects/CreateProjectModal";
import { getProjects } from "../../services/projectsService";
import "../../styles/dashboard.css";
import { canCreateProject } from "../../services/tokenService";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import {
  faFileLines,
  faPaperclip,
  faPen,
  faTrashCan,
  faMagnifyingGlass,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await getProjects({ search, status, priority });
      console.log("Projects Data:", response.data.data.data);
      setProjects(response.data.data.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [search, status, priority]);
  const canCreate = canCreateProject();

  return (
    <div className="dashboard">
      <DashboardNavbar />

      <main className="projects-content">
        {/* Header */}
        <div className="projects-header">
          <h1>All Projects</h1>

          {canCreate && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="add-project-btn "
            >
              + Add Project
            </button>
          )}
        </div>

        {/* Search and Filters */}
        <div className="projects-toolbar">
          <div className="projects-search">
            <FontAwesomeIcon icon={faMagnifyingGlass} />

            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="projects-filters">
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="On Hold">On Hold</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        {/* Projects Table */}
        <div className="projects-table-container">
          <table className="projects-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Start Date</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Files</th>
                <th>Teams</th>
                <th>Priority</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8">Loading projects...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="8">{error}</td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan="8">No projects found</td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr key={project.id}>
                    {/* Project Name */}
                    <td>
                      <div className="project-name-cell">
                        <span className="project-file-icon">
                          <FontAwesomeIcon icon={faFileLines} />
                        </span>
                        <Link to={`/projects/${project.id}`}>
                          {project.name}
                        </Link>{" "}
                      </div>
                    </td>

                    {/* Start Date */}
                    <td>{project.start_date || "-"}</td>

                    {/* Deadline */}
                    <td>{project.deadline || "-"}</td>

                    {/* Status */}
                    <td>
                      <span
                        className={`status-badge ${project.status?.toLowerCase().replace(" ", "-")}`}
                      >
                        {project.status}
                      </span>
                    </td>

                    {/* Files */}
                    <td>
                      <div className="project-files">
                        <span className="file-icon">
                          <FontAwesomeIcon icon={faPaperclip} />
                        </span>{" "}
                        {project.files_count ?? 0} Files
                      </div>
                    </td>

                    {/* Teams */}
                    <td>
                      <div className="project-teams">
                        {project.teams?.map((team) => (
                          <span className="team-avatar" key={team.id}>
                            {team.name.charAt(0).toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Priority */}
                    <td>
                      <span
                        className={`priority-badge ${project.priority?.toLowerCase()}`}
                      >
                        {project.priority}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="project-actions">
                        <span className="edit-action">✎</span>
                        <span className="delete-action">▤</span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {isModalOpen && (
          <CreateProjectModal
            onClose={() => setIsModalOpen(false)}
            onSuccess={fetchProjects}
          />
        )}
      </main>
    </div>
  );
}
