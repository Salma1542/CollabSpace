export default function ProjectProgress({ project }) {
  const stats = project.tasks_statistics;
  const percentage = project.progress_percentage;

  return (
    <div className="project-progress-card">
      <h3>Project Progress</h3>

    <div className="progress-overview">
  <div
    className="progress-gauge"
style={{
  "--needle-angle": `${percentage * 1.8 - 180}deg`
}}  >
    <div className="gauge-arc"></div>
    <div className="gauge-needle"></div>
    <div className="gauge-pivot"></div>
  </div>

  <div className="progress-info">
    <strong>{percentage}%</strong>
    <span>Project Completed</span>
    <small>
      Tasks completed: {stats.completed}/{stats.total}
    </small>
  </div>
</div>

      <div className="task-statistics">
        <div className="task-stat-item">
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </div>

        <div className="task-stat-item">
          <span>In Progress</span>
          <strong>{stats.in_progress}</strong>
        </div>

        <div className="task-stat-item">
          <span>In Review</span>
          <strong>{stats.in_review}</strong>
        </div>

        <div className="task-stat-item">
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>
      </div>
    </div>
  );
}