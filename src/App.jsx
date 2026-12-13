import { Navigate, Route, Routes } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import AddTask from './pages/AddTask';
import TaskDetails from './pages/TaskDetails';
import CompletedTasks from './pages/CompletedTasks';
import './App.css';


function BasicProtectedRoute({ children }) {
  const hasAccess = sessionStorage.getItem('assignment6_access') === 'true';

  return hasAccess ? children : <Navigate to="/access" replace />;
}

function AccessPage() {
  const enterWorkspace = () => {
    sessionStorage.setItem('assignment6_access', 'true');
    window.location.href = '/dashboard';
  };

  return (
    <div className="access-page">
      <div className="access-card">
        <div className="brand-mark">T</div>
        <h1>Welcome to TaskFlow</h1>
        <p>Enter your workspace to manage your tasks.</p>
        <button onClick={enterWorkspace}>Enter Workspace</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <Routes>
        <Route path="/access" element={<AccessPage />} />

        <Route
          element={
            <BasicProtectedRoute>
              <Layout />
            </BasicProtectedRoute>
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tasks/new" element={<AddTask />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="/completed" element={<CompletedTasks />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </TaskProvider>
  );
}