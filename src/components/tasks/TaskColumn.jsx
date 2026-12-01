import {  useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
export default function TaskColumn({ status, column ,onAddTask}) {
  const { setNodeRef, isOver } = useDroppable({
    id: status.key,
  });


  return (
    <div
      ref={setNodeRef}
      className={`task-column ${isOver ? "drag-over" : ""}`}
    >
      <div className={`task-column-header ${status.className}`}>
  <div className="column-title">
    <span className="column-dot"></span>
    <span>{status.title}</span>
  </div>

  <span className="column-count">{column?.count || 0}</span>
</div>
  <div className="task-column-content">
        <button className="add-task-button" onClick={onAddTask}>Add Task +</button>

        {column?.tasks?.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}