import { useEffect, useState } from "react";
import { createProject, getTeams } from "../../services/projectsService";

export default function CreateProjectModal({ onClose, onSuccess }) {
  const [teams, setTeams] = useState([]);
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Planning");
const fetchProjects = async () => {
  try {
    setLoading(true);
    const response = await getProjects();
    setProjects(response.data.data.data);
    setError("");
  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to load projects"
    );
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchProjects();
}, []);
  const handleSubmit= async(e)=>{
    e.preventDefault()
    const formData={
     name,
    description,
    start_date: startDate,
    deadline,
    priority,
    status,
    teams: selectedTeams,
    }
try {

  const response = await createProject(formData);

  console.log("Project Created:", response.data);
  onSuccess()
  onClose();
} catch (err) {
  console.log("Create Project Error:", err.response?.data || err);
}

  }
  return (
    <div className="modal-overlay">
      <div className="create-project-modal">
        <div className="modal-header">
          <h2>Create New Project</h2>

          <button className="modal-close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="project-name">Project Name *</label>
            <input
              type="text"
              id="project-name"
              placeholder="Enter project name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-priority">Priority *</label>
            <select
              id="project-priority"
              defaultValue=""
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="" disabled>
                Select priority
              </option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              placeholder="Describe your project..."
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="start-date">Start Date</label>
              <input
                type="date"
                id="start-date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="deadline">Deadline</label>
              <input
                type="date"
                id="deadline"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="project-status">Status</label>
            <select
              id="project-status"
              defaultValue="Planning"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="On Hold">On Hold</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="project-teams">Assign Teams</label>

            <select
              id="project-teams"
              defaultValue=""
              multiple
              value={selectedTeams}
              onChange={(e) => {
                const selectedId = Array.from(
                  e.target.selectedOptions,
                  (option) => Number(option.value),
                );
                setSelectedTeams(selectedId);
              }}
            >
              {teams.length === 0 ? (
                <option disabled>No teams available</option>
              ) : (
                teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="project-members">Assign Members</label>
            <select id="project-members" defaultValue="">
              <option value="">Select a member</option>
            </select>
          </div>
          <div className="modal-footer">
  <button type="button" onClick={onClose}>
    Cancel
  </button>

  <button type="submit" className="submit-button">
    Create Project
  </button>
</div>
        </form>
      </div>
    </div>
  );
}
