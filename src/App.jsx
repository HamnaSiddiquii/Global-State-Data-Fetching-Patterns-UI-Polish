import React from 'react';
import { useAppStore } from './store/useAppStore';
import { TaskDashboard } from './components/TaskDashboard';
import { LoginForm } from './components/LoginForm';

export default function App() {
  const { user, toast } = useAppStore();

  return (
    <div className="app-container">
      {/* Global Toast Notification */}
      {toast && <div className={`toast-banner ${toast.type}`}>{toast.message}</div>}

      {/* Conditional View Routing */}
      {user ? <TaskDashboard /> : <LoginForm />}
    </div>
  );
}