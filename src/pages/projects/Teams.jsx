import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import { getProjectTeams } from "../../services/projectsService";
import ProjectTabs from "../../components/projects/ProjectTabs";
import "../../styles/teams.css"
export default function Teams() {
    const {id}=useParams()
      const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("")
  useEffect(()=>{
     const fetchTeams=async()=>{
        try {
            setLoading(true)
            const response=await getProjectTeams(id)
             console.log("Project Teams:", response.data);

        setTeams(response.data.data || []);
        setError("");
            
        } catch (err) {
            setError(
          err.response?.data?.message || "Failed to load teams"
        );
        }finally {
      setLoading(false);
    }
    
}
fetchTeams();
  },[id])
    return(
        <>
        <DashboardNavbar/>
        <div className="teams-page">
            <div className="teams-page-header">
  <h1>Project Teams</h1>
  <p>Manage the teams working on this project</p>
</div>

        <ProjectTabs projectId={id} />
        
         {loading && <p>Loading teams...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && teams.length === 0 && (
          <p>No teams found for this project.</p>
        )}
             {!loading && !error && teams.length > 0 && (
          <div className="teams-list">
  {teams.map((team) => (
    <div className="team-card" key={team.id}>

      <div className="team-card-header">
        <div>
          <h2>{team.name}</h2>
          <p>{team.members?.length || 0} Members</p>
        </div>

        <span className="team-progress">
          {team.completion_percentage}% Completed
        </span>

      </div>
      <div className="team-progress-bar">
  <div
    className="team-progress-fill"
    style={{
      width: `${team.completion_percentage}%`,
    }}
  />
</div>

      <div className="team-stats">
        <div>
          <span>Total Tasks</span>
          <strong>{team.total_tasks}</strong>
        </div>

        <div>
          <span>Completed Tasks</span>
          <strong>{team.completed_tasks}</strong>
        </div>
      </div>

      <div className="team-members">
        <h3>Team Members</h3>

        <div className="members-list">
          {team.members?.map((member) => (
            <div className="member-card" key={member.id}>
              {member.avatar_url ? (
                <img
                  src={member.avatar_url}
                  alt={member.name}
                />
              ) : (
                <div className="member-avatar-placeholder">
                  {member.name?.charAt(0)}
                </div>
              )}

              <div className="member-info">
                <strong>{member.name}</strong>
                <span>{member.role_in_team}</span>
              </div>

              {member.is_leader && (
                <span className="leader-badge">Leader</span>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  ))}
        </div>
        )} 
        </div>
        </>
    )
}