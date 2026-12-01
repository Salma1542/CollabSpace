import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { getProjectOverview, getProjectTeams } from "../../services/projectsService";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import ProjectHeader from "../../components/projects/ProjectHeader";
import "../../styles/projectDetails.css";
import ProjectChart from "../../components/projects/ProjectChart";
import ProjectProgress from "../../components/projects/ProjectProgress";
import TeamMembers from "../../components/projects/TeamMembers";
import ProductDetails from "../../components/projects/ProductDetails";
import { Link } from "react-router-dom";
export default function ProjectDetails(){
    const{id}=useParams()
    const [project, setProject] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [teams, setTeams] = useState([]);
useEffect(()=>{
    const fetchProject=async()=>{
       try{
         setLoading(true)
        const response=await getProjectOverview(id)
        const teamResponse=await getProjectTeams(id)
              console.log("Project Overview:", response.data);
              console.log("Project Teams:", teamResponse.data);
              console.log("Direct Members:", response.data.data.direct_members);
console.log("Teams Details:", teamResponse.data.data);

setProject(response.data.data)
setTeams(teamResponse.data.data)
      setError("");
       }catch(err){
setError(
        err.response?.data?.message || "Failed to load project"
      );
    } finally {
      setLoading(false);
    }
       

    }
    fetchProject()
},[id])
if (loading) return <p>Loading...</p>;

if (error) return <p>{error}</p>;
console.log("Chart Data:", project.chart.data);
return (
 <>
    <DashboardNavbar />
  <div className="project-details-page">

    <ProjectHeader project={project} />
    <div className="project-tabs">
  <button className="active">Overview</button>
<Link to={`/projects/${id}/tasks`}>Tasks</Link>
  <button>Teams</button>
  <button>Files</button>
</div>
<div className="project-content-grid">

  {/* Left Column */}
  <div className="project-left-column">
<div className="details-card description-card">
  <div className="card-title">
    <h3>Description</h3>
  </div>

  <p>{project.description || "No description available."}</p>
</div>

    <div className="details-card">
      <h3>Project Overview</h3>
      <ProjectChart data={project.chart.data} />
    </div>

   <div className="details-card">
  <ProductDetails project={project} />
</div>

  </div>

  {/* Right Column */}
  <div className="project-right-column">
<div className="details-card">
  <ProjectProgress project={project} />
</div>

    <div className="details-card">
  <TeamMembers teams={teams} />
</div>

  </div>

</div>

   
  </div>
 </>
);
}