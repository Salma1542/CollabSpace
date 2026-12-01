
import { useParams } from "react-router-dom";
import DashboardNavbar from "../../components/dashboard/DashboardNavbar";
import "../../styles/tasks.css";
import { useEffect, useState } from "react";
import {
  getProjectTasks,
  updateTaskStatus,
    getProjectTeams

} from "../../services/projectsService";import TaskCard from "../../components/tasks/TaskCard";
import { DndContext, useDroppable } from "@dnd-kit/core";
import TaskColumn from "../../components/tasks/TaskColumn";
import AddTaskModal from "../../components/tasks/AddTaskModal";
import ProjectTabs from "../../components/projects/ProjectTabs";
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
const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
const [teamMembers, setTeamMembers] = useState([]);

const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await getProjectTasks(id);
const teamsResponse = await getProjectTeams(id);

const members = teamsResponse.data.data[0]?.members || [];

setTeamMembers(members);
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
console.log("Project Teams:", teamsResponse.data);
console.log("Team Details:", teamsResponse.data.data[0]);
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

useEffect(() => {
  
  fetchTasks();
}, [id]);
const moveTask = (taskId, newStatus) => {
  setTasks((prevTasks) => {
    const oldStatus = Object.keys(prevTasks.columns).find(
      (status) =>
        prevTasks.columns[status].tasks.some(
          (task) => task.id === taskId
        )
    );

    if (!oldStatus || oldStatus === newStatus) {
      return prevTasks;
    }

    const task = prevTasks.columns[oldStatus].tasks.find(
      (task) => task.id === taskId
    );

    return {
      ...prevTasks,
      columns: {
        ...prevTasks.columns,

        [oldStatus]: {
          ...prevTasks.columns[oldStatus],
          count: prevTasks.columns[oldStatus].count - 1,
          tasks: prevTasks.columns[oldStatus].tasks.filter(
            (task) => task.id !== taskId
          ),
        },

        [newStatus]: {
          ...prevTasks.columns[newStatus],
          count: prevTasks.columns[newStatus].count + 1,
          tasks: [
            { ...task, status: newStatus },
            ...prevTasks.columns[newStatus].tasks,
          ],
        },
      },
    };
  });
};
const handleDragEnd = async (event) => {
  const { active, over } = event;

  if (!over) return;

  const taskId = active.id;
  const newStatus = over.id;

  const oldTasks = tasks;

  if (!oldTasks) return;

  const oldStatus = Object.keys(oldTasks.columns).find(
    (status) =>
      oldTasks.columns[status].tasks.some(
        (task) => task.id === taskId
      )
  );

  if (!oldStatus || oldStatus === newStatus) return;

  // Move task immediately in the UI
  moveTask(taskId, newStatus);

  try {
    await updateTaskStatus(taskId, newStatus);
  } catch (err) {
    console.log("Update Task Status Error:", err);

    // Restore previous data if API fails
    setTasks(oldTasks);
  }
};
  return (
    <>
      <DashboardNavbar />
      <div className="tasks-page">
        
        <div className="tasks-page-header">
          <h1>Project Tasks</h1>
        </div>
<ProjectTabs projectId={id} />

<DndContext onDragEnd={handleDragEnd}>
    <div className="tasks-board">
   {taskStatuses.map((status) => (
  <TaskColumn
    key={status.key}
    status={status}
    column={tasks?.columns?.[status.key]}
    onAddTask={() => setIsAddTaskOpen(true)}
  />
))}
</div>
</DndContext>
{isAddTaskOpen && (
<AddTaskModal onClose={() => setIsAddTaskOpen(false)}    projectId={id}
  teamMembers={teamMembers}
  onTaskCreated={fetchTasks}

/>)}
      </div>
    </>
  );
}
