import { useState } from "react";
import { createTask } from "../../services/projectsService";
export default function AddTaskModal({onClose,projectId,  teamMembers,  onTaskCreated,

}) {
    const [formData, setFormData] = useState({
  name: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  assigned_to: "",
  due_date: "",
});
const handleSubmit=async(e)=>{
    e.preventDefault()
    const taskData={
        project_id:projectId,
        ...formData
    }
   try {
  const response = await createTask(taskData);

  console.log("Task created:", response.data);

  await onTaskCreated();
  onClose();

} catch (error) {
  console.error("Failed to create task:", error);
}

}
  return (

    <div className="add-task-overlay">
  <div className="add-task-modal">
    <div className="modal-header">
      <h2>Add New Task</h2>
      <button
        type="button"
        className="modal-close"
        onClick={onClose}
      >
        &times;
      </button>
    </div>
      <form onSubmit={handleSubmit}>
  <div className="form-group">
    <label htmlFor="name">
      Task name <span>*</span>
    </label>

    <input
      type="text"
      id="name"
      name="name"
      required
      value={formData.name}
onChange={(e) =>
  setFormData({
    ...formData,
    name: e.target.value,
  })
}
    />
  </div>
  <div className="form-group">
  <label htmlFor="description">Description</label>

  <textarea
    id="description"
    name="description"
    rows="5"
    value={formData.description}
onChange={(e) =>
  setFormData({
    ...formData,
    description: e.target.value,
  })
}
  />
</div>
<div className="form-group">
  <label htmlFor="priority">
    Priority <span>*</span>
  </label>

  <select
    id="priority"
    name="priority"
    defaultValue="Medium"
    required
    value={formData.priority}
onChange={(e) =>
  setFormData({
    ...formData,
    priority: e.target.value,
  })
}
  >
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
  </select>
</div>
<div className="form-group">
  <label htmlFor="status">Status</label>

  <select id="status" name="status" defaultValue="Pending" value={formData.status}
onChange={(e) =>
  setFormData({
    ...formData,
    status: e.target.value,
  })
}>
    <option value="Pending">Pending</option>
    <option value="In Progress">In Progress</option>
    <option value="In Review">In Review</option>
    <option value="Completed">Completed</option>
  </select>
</div>
<div className="form-group">
  <label htmlFor="assigned_to">Assign to project member</label>

  <select id="assigned_to" name="assigned_to" defaultValue="" value={formData.assigned_to}
onChange={(e) =>
  setFormData({
    ...formData,
    assigned_to: e.target.value,
  })
}>
    <option value="">Select a member</option>

    {teamMembers.map((member) => (
      <option key={member.id} value={member.id}>
        {member.name}
      </option>
    ))}
  </select>
</div>
<div className="form-group">
  <label htmlFor="due_date">Due Date</label>

  <input
    type="date"
    id="due_date"
    name="due_date"
    value={formData.due_date}
onChange={(e) =>
  setFormData({
    ...formData,
    due_date: e.target.value,
  })
}
  />
</div>
<div className="form-actions">
  <button
    type="button"
    className="cancel-button"
    onClick={onClose}
  >
    Cancel
  </button>

  <button
    type="submit"
    className="submit-button"
  >
    Create Task
  </button>
</div>
</form>
    </div>
    </div>
  );
}