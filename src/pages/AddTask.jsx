
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import {
  TASK_PRIORITIES,
  TASK_CATEGORIES,
  TASK_STATUSES,
  createTaskId,
} from '../utils/taskUtils';

export default function AddTask() {
  const navigate = useNavigate();
  const { addTask } = useTasks();

  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    category: 'Academic',
    dueDate: '',
    status: 'Raised',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim() || !form.dueDate) {
      setError('Please complete all required fields.');
      return;
    }

    addTask({
      ...form,
      id: createTaskId(),
      title: form.title.trim(),
      description: form.description.trim(),
      raisedAt: new Date().toISOString(),
    });

    navigate('/tasks');
  };

  return (
    <div className="page-wrapper">
      <Link to="/tasks" className="back-link">
        <ArrowLeft size={17} /> Back to tasks
      </Link>

      <div className="page-heading">
        <div>
          <p className="eyebrow">TASK MANAGEMENT</p>
          <h1>Create a new task</h1>
          <p>Add the details below to organize your work.</p>
        </div>
      </div>

      <form className="task-form-card" onSubmit={handleSubmit}>
        <div className="form-section-title">
          <h2>Task information</h2>
          <span>All fields are required</span>
        </div>

        <div className="form-field">
          <label htmlFor="title">Task Header</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Complete React assignment"
            maxLength={100}
          />
        </div>

        <div className="form-field">
          <label htmlFor="description">Task Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe what needs to be done..."
            rows={5}
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
              {TASK_PRIORITIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={handleChange}>
              {TASK_CATEGORIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="status">Initial Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {TASK_STATUSES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <Link to="/tasks" className="secondary-button">Cancel</Link>
          <button type="submit" className="primary-button">
            <Save size={17} /> Create Task
          </button>
        </div>
      </form>
    </div>
  );
}
