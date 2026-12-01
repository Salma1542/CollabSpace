import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({ task, onEdit, onDelete }) {
  const [showMenu, setShowMenu] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
  } = useDraggable({
    id: task.id,
  });

  return (
    <div
      ref={setNodeRef}
      className="task-card"
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
      }}
    >
      <div className="task-card-top">
        <span className={`task-priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        <div className="task-card-actions">
          <button
            type="button"
            className="task-menu-button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setShowMenu((prev) => !prev)}
          >
            ⋮
          </button>

          {showMenu && (
            <div className="task-dropdown">
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false);
                  onEdit(task);
                }}
              >
                Update
              </button>

              <button
                type="button"
                className="delete-option"
                onClick={() => {
                  setShowMenu(false);
                  onDelete(task);
                }}
              >
                Delete
              </button>
            </div>
          )}

          <div
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            className="task-drag-handle"
          >
            <span>⠿</span>
          </div>
        </div>
      </div>

      <h3>{task.name}</h3>
      <p>{task.description}</p>

      <div className="task-card-footer">
        <div className="task-assignee">
          {task.assignee?.avatar_url ? (
            <img src={task.assignee.avatar_url} alt={task.assignee.name} />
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