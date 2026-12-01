import { Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/auth/Login'
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";
import Projects from "./pages/projects/Projects";
import ProjectDetails from "./pages/projects/ProjectDetails";
import Tasks from "./pages/projects/Tasks";
import Teams from "./pages/projects/Teams";
import Files from "./pages/projects/Files";
function App() {

  return (
    <>
 <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/projects/:id" element={<ProjectDetails />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:id/tasks" element={<Tasks />} />
      <Route path="/projects/:id/teams" element={<Teams />} />
      <Route path="/projects/:id/files" element={<Files />} />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
        </>
  )
}

export default App
