
import { useParams } from "react-router-dom";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import "../../styles/tasks.css";
import { useEffect, useState } from "react";
import { getProjectTasks } from "../../services/projectsService";
import TaskCard from "../../components/tasks/TaskCard";
const taskStatuses = [
  { key: "Pending", className: "todo", title: "To-do" },
  { key: "In Progress", className: "in_progress", title: "In Progress" },
  { key: "In Review", className: "in_review", title: "In Review" },
  { key: "Completed", className: "completed", title: "Completed Tasks" },
];


export default function Tasks() {
  const { id } = useParams();
const [tasks, setTasks] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
useEffect(() => {
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await getProjectTasks(id);

      console.log("Kanban Tasks:", response.data);
      console.log(
  "Pending Task Example:",
  response.data.data.columns.Pending.tasks[0]
);

console.log(
  "In Progress Task Example:",
  response.data.data.columns["In Progress"].tasks[0]
);

      setTasks(response.data.data);
      setError("");
    } catch (err) {
      console.log("Tasks Error:", err);
      setError(
        err.response?.data?.message || "Failed to load tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  fetchTasks();
}, [id]);
  return (
    <>
      <DashboardNavbar />

      <div className="tasks-page">
        
        <div className="tasks-page-header">
          <h1>Project Tasks</h1>
        </div>

        <div className="tasks-board">
  {taskStatuses.map((status) => {
    const column = tasks?.columns?.[status.key];

    return (
      <div className="task-column" key={status.key}>
        <div className={`task-column-header ${status.className}`}>
          <span>{status.title}</span>
          <span>{column?.count || 0}</span>
        </div>

        <div className="task-column-content">
          <button className="add-task-button">Add Task +</button>

          {column?.tasks?.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    );
  })}
</div>
      </div>
    </>
  );
}
