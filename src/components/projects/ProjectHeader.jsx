export default function ProjectHeader({ project }) {
  if (!project) return null;

  const dueDate = project.due_date_indicator;

  return (
    <div className="project-page-header">
      <div className="project-breadcrumb">
        <span>Projects</span>
        <span>›</span>
        <span>{project.name}</span>
      </div>

      <div className="project-header-content">
        <div className="project-title">
          <h1>{project.name}</h1>

          <span className="completion-badge">
            {project.progress_percentage}% Completed
          </span>
        </div>

        <div className="due-date-card">
          <div className="due-date-top">
            <span>Due Date</span>
            <strong>
              {dueDate.days_remaining} days remaining
            </strong>
          </div>

          <div className="due-date-bottom">
            <span>Start: {dueDate.start_date}</span>
            <span>Deadline: {dueDate.deadline}</span>
          </div>
        </div>
      </div>
    </div>
  );
}