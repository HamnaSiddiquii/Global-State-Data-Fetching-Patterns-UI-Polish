import React, { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { SkeletonLoader, EmptyState } from './UIStates';

export const TaskDashboard = () => {
  const [taskTitle, setTaskTitle] = useState('');
  
  // Consuming Shared State directly without Prop-Drilling
  const { user, tasks, isLoading, fetchTasks, addTask, logout, toast } = useAppStore();

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addTask(taskTitle.trim());
    setTaskTitle('');
  };

  return (
    <div className="dashboard-card">
      {toast && <div className={`toast-banner ${toast.type}`}>{toast.message}</div>}

      <header className="dashboard-header">
        <div>
          <h2>Workspace Dashboard</h2>
          <span className="user-badge">{user?.email}</span>
        </div>
        <button onClick={logout} className="btn-secondary">Logout</button>
      </header>

      <form onSubmit={handleSubmit} className="task-input-group">
        <input
          type="text"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button type="submit" className="btn-primary">Add Task</button>
      </form>

      {/* Conditional UI State Rendering */}
      {isLoading ? (
        <SkeletonLoader count={4} />
      ) : tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span>{task.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};