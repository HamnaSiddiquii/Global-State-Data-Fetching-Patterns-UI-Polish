// Skeleton Loader Component
export const SkeletonLoader = ({ count = 3 }) => {
  return (
    <div className="skeleton-container">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-line short"></div>
          <div className="skeleton-line long"></div>
        </div>
      ))}
    </div>
  );
};

// Empty State Component
export const EmptyState = ({ onActionClick }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon">📋</div>
      <h3>No tasks found</h3>
      <p>Your task list is completely clear. Get started by creating your first item above.</p>
    </div>
  );
};