import { useEffect, useState } from "react";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import "../../styles/dashboard.css"
import { getDashboard } from "../../services/dashboardService";
export default function Dashboard(){
    const[dashboardData,setDashboardData]=useState(null)
      const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
    useEffect(()=>{
        const fetchDashboard=async()=>{
            try{
                const response= await getDashboard()
console.log(
  "Dashboard Data:",
  JSON.stringify(response.data.data, null, 2)
);               setDashboardData(response.data)
            }catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
        }
        fetchDashboard()

    },[])
    return(
        <>
         <div className="dashboard">
      <DashboardNavbar/>
      <main className="dashboard-content">
 {loading && <p>Loading dashboard...</p>}

        {error && <p className="error-message">{error}</p>}
      </main>
    </div>
        </>
    )
}