export default function ProductDetails({ project }) {
  const dueDate = project.due_date_indicator;
  const stats = project.tasks_statistics;

  return (
    <div className="product-details">
      <h3>Product Details</h3>

      <div className="product-details-grid">

        <div className="product-detail-item">
          <span>Status</span>
          <strong>{project.status}</strong>
        </div>

        <div className="product-detail-item">
          <span>Start Date</span>
          <strong>{dueDate.start_date}</strong>
        </div>

        <div className="product-detail-item">
          <span>Deadline</span>
          <strong>{dueDate.deadline}</strong>
        </div>

        <div className="product-detail-item">
          <span>Priority</span>
          <strong>{project.priority}</strong>
        </div>

        <div className="product-detail-item">
          <span>Total Tasks</span>
          <strong>{stats.total}</strong>
        </div>

      </div>
    </div>
  );
}