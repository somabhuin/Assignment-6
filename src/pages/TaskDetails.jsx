
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Save, Trash2 } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import {
  TASK_PRIORITIES,
  TASK_CATEGORIES,
  TASK_STATUSES,
  formatDate,
} from '../utils/taskUtils';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useTasks();

  const task = tasks.find((item) => item.id === id);

  const [editing, setEditing] = useState(
    new URLSearchParams(window.location.search).get('edit') === 'true'
  );
  const [form, setForm] = useState(task ? { ...task } : {});

  if (!task) {
    return (
      <div className="empty-state">
        <h3>Task not found</h3>
        <p>This task may have been deleted.</p>
        <Link to="/tasks" className="primary-button">Back to tasks</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim() || !form.dueDate) {
      alert('Please complete all required fields.');
      return;
    }

    updateTask(id, {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });

    setEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this task permanently?')) {
      deleteTask(id);
      navigate('/tasks');
    }
  };

  return (
    <div className="page-wrapper">
      <Link to="/tasks" className="back-link">
        <ArrowLeft size={17} /> Back to tasks
      </Link>

      <div className="page-heading heading-with-action">
        <div>
          <p className="eyebrow">TASK DETAILS</p>
          <h1>{editing ? 'Edit task' : task.title}</h1>
          <p>{task.id}</p>
        </div>

        {!editing && (
          <button className="secondary-button" onClick={() => setEditing(true)}>
            <Pencil size={17} /> Edit task
          </button>
        )}
      </div>

      {editing ? (
        <form className="task-form-card" onSubmit={handleSave}>
          <div className="form-field">
            <label htmlFor="title">Task Header</label>
            <input
              id="title"
              name="title"
              value={form.title || ''}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="description">Task Description</label>
            <textarea
              id="description"
              name="description"
              rows={5}
              value={form.description || ''}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="priority">Priority</label>
              <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
                {TASK_PRIORITIES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={form.category} onChange={handleChange}>
                {TASK_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="dueDate">Due Date</label>
              <input
                id="dueDate"
                type="date"
                name="dueDate"
                value={form.dueDate || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="status">Status</label>
              <select id="status" name="status" value={form.status} onChange={handleChange}>
                {TASK_STATUSES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setForm({ ...task });
                setEditing(false);
              }}
            >
              Cancel
            </button>
            <button type="submit" className="primary-button">
              <Save size={17} /> Save changes
            </button>
          </div>
        </form>
      ) : (
        <div className="task-form-card detail-card">
          <div className="detail-row">
            <span>Description</span>
            <p>{task.description}</p>
          </div>
          <div className="detail-row">
            <span>Priority</span>
            <strong>{task.priority}</strong>
          </div>
          <div className="detail-row">
            <span>Category</span>
            <strong>{task.category}</strong>
          </div>
          <div className="detail-row">
            <span>Raised Date & Time</span>
            <strong>{new Date(task.raisedAt).toLocaleString('en-IN')}</strong>
          </div>
          <div className="detail-row">
            <span>Due Date</span>
            <strong>{formatDate(task.dueDate)}</strong>
          </div>
          <div className="detail-row">
            <span>Status</span>
            <strong>{task.status}</strong>
          </div>

          <div className="form-actions">
            <button className="secondary-button delete-button" onClick={handleDelete}>
              <Trash2 size={17} /> Delete task
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
