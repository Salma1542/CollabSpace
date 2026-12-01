
export default function TaskCard({ task }) {
  return (
    <div className="task-card">
      <div className="task-card-top">
        <span className={`task-priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        <button className="task-menu">•••</button>
      </div>

      <h3>{task.name}</h3>

      <p>{task.description}</p>

      <div className="task-card-footer">
        <div className="task-assignee">
          {task.assignee?.avatar_url ? (
            <img
              src={task.assignee.avatar_url}
              alt={task.assignee.name}
            />
          ) : (
            <div className="task-avatar-placeholder">
              {task.assignee?.name?.charAt(0) || "?"}
            </div>
          )}

          <span>{task.assignee?.name || "Unassigned"}</span>
        </div>

        <span className="task-due-date">
          {task.due_date || "No deadline"}
        </span>
      </div>
    </div>
  );
}
