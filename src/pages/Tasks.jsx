
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Search, Eye, Pencil, Trash2, CheckCircle2,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/taskUtils';

export default function Tasks() {
  const { tasks, deleteTask, completeTask } = useTasks();

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        `${task.title} ${task.description}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
        matchesSearch &&
        (priorityFilter === 'All' || task.priority === priorityFilter) &&
        (categoryFilter === 'All' || task.category === categoryFilter) &&
        (statusFilter === 'All' || task.status === statusFilter)
      );
    });
  }, [tasks, search, priorityFilter, categoryFilter, statusFilter]);

  return (
    <div className="page-wrapper">
      <div className="page-heading heading-with-action">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>All Tasks</h1>
          <p>Manage and track everything you need to get done.</p>
        </div>
        <Link to="/tasks/new" className="primary-button">
          <Plus size={18} /> Add Task
        </Link>
      </div>

      <div className="task-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="All">All priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="All">All categories</option>
          <option value="Academic">Academic</option>
          <option value="Personal">Personal</option>
        </select>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          <option value="Raised">Raised</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="task-list-header">
        <h2>Task list</h2>
        <span>{filteredTasks.length} tasks found</span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon"><CheckCircle2 size={28} /></div>
          <h3>No tasks found</h3>
          <p>Try changing your filters or create a new task.</p>
          <Link to="/tasks/new" className="primary-button">Create a task</Link>
        </div>
      ) : (
        <div className="tasks-table-wrap">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Due date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div className="task-name-cell">
                      <strong>{task.title}</strong>
                      <span>{task.id}</span>
                    </div>
                  </td>
                  <td>{task.category}</td>
                  <td>
                    <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>{formatDate(task.dueDate)}</td>
                  <td>
                    <span className={`status-badge status-${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/tasks/${task.id}`} title="View task"><Eye size={17} /></Link>
                      <Link to={`/tasks/${task.id}?edit=true`} title="Edit task"><Pencil size={17} /></Link>
                      {task.status !== 'Closed' && (
                        <button onClick={() => completeTask(task.id)} title="Complete task">
                          <CheckCircle2 size={17} />
                        </button>
                      )}
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this task permanently?')) {
                            deleteTask(task.id);
                          }
                        }}
                        title="Delete task"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
