import { useEffect, useState } from "react";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import { useParams } from "react-router-dom";
import { getProjectFiles, downloadFile } from "../../services/projectsService";import ProjectTabs from "../../components/projects/ProjectTabs";
import "../../styles/files.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faFile } from "@fortawesome/free-solid-svg-icons";
export default function Files(){
    const[files,setFiles]=useState([])
      const [loading, setLoading] = useState(true);
  const [error, setError] = useState("")
  const{id}=useParams()
  useEffect(()=>{
const fetchData=async()=>{
    setLoading(true)
    try {
        const response=await getProjectFiles(id)
  setFiles(response.data.data.data || []);
  console.log("Project Files:", response.data);
  console.log("First File:", response.data.data.data[0]);
      setError("");        
    } catch (err) {
      console.log("Files Error:", err);

      setError(
        err.response?.data?.message || "Failed to load files"
      );

    } finally {
      setLoading(false);
    }
}
fetchData()
  },[id])
  const handleDownload=async (file)=>{
    try {
        const response=await downloadFile(file.id)
        const blobUrl=window.URL.createObjectURL(
            new Blob([response.data])

        )

           const link = document.createElement("a");
    link.href = blobUrl;
    link.download = file.name;

    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
            console.log("Download Error:", error);

    }
  }
return(
    <>
    <DashboardNavbar/>
     <div className="files-page">
        <ProjectTabs projectId={id} />

        <div className="files-page-header">
          <h1>Project Files</h1>
          <p>Manage and share your project files</p>
        </div>
        {loading && <p>Loading files...</p>}

{error && <p>{error}</p>}

{!loading && !error && files.length === 0 && (
  <p>No files found for this project.</p>
)}

{!loading && !error && files.length > 0 && (
 <div className="files-list">
  {files.map((file) => (
    <div className="file-card" key={file.id}>
      <div className="file-icon">
<FontAwesomeIcon icon={faFile} />      </div>

      <div className="file-info">
        <h3>{file.name}</h3>
        <p>
          {file.file_size_formatted} · Uploaded by {file.uploaded_by}
        </p>
      </div>

      <span className="file-date">
        {new Date(file.created_at).toLocaleDateString()}
      </span>
      <div className="file-actions">
  <button
  className="download-btn"
  onClick={() => handleDownload(file)}
  title="Download file"
>
<FontAwesomeIcon icon={faDownload} /></button>
</div>
    </div>
  ))}
</div>
)}
      </div>
    </>
)
}