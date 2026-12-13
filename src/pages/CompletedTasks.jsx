
import { Link } from 'react-router-dom';
import { CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/taskUtils';

export default function CompletedTasks() {
  const { tasks, updateTask } = useTasks();

  const completedTasks = tasks.filter(
    (task) => task.status === 'Closed'
  );

  const reopenTask = (id) => {
    updateTask(id, { status: 'Pending' });
  };

  return (
    <div className="page-wrapper">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR ACHIEVEMENTS</p>
          <h1>Completed Tasks</h1>
          <p>Everything you've successfully finished.</p>
        </div>
      </div>

      <div className="completion-summary">
        <div className="completion-icon">
          <CheckCircle2 size={26} />
        </div>
        <div>
          <strong>{completedTasks.length}</strong>
          <span>Tasks completed</span>
        </div>
      </div>

      {completedTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <CheckCircle2 size={28} />
          </div>
          <h3>No completed tasks yet</h3>
          <p>Tasks you mark as closed will appear here.</p>
          <Link to="/tasks" className="primary-button">
            View all tasks
          </Link>
        </div>
      ) : (
        <div className="completed-list">
          {completedTasks.map((task) => (
            <div className="completed-task-card" key={task.id}>
              <div className="completed-check">
                <CheckCircle2 size={21} />
              </div>

              <div className="completed-task-info">
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <span>
                  {task.category} · {task.priority} priority · Due {formatDate(task.dueDate)}
                </span>
              </div>

              <div className="completed-actions">
                <Link to={`/tasks/${task.id}`} title="View task">
                  <Eye size={18} />
                </Link>
                <button
                  onClick={() => reopenTask(task.id)}
                  title="Reopen task"
                >
                  <RotateCcw size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
