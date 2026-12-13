
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/taskUtils';

const COLORS = ['#6478ee', '#f5a623', '#20b486'];

export default function Dashboard() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Closed').length;
  const pending = tasks.filter((t) => t.status === 'Pending').length;
  const raised = tasks.filter((t) => t.status === 'Raised').length;

  const chartData = [
    { name: 'Raised', value: raised },
    { name: 'Pending', value: pending },
    { name: 'Closed', value: completed },
  ].filter((item) => item.value > 0);

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.raisedAt) - new Date(a.raisedAt))
    .slice(0, 5);

  const stats = [
    { label: 'Total tasks', value: total, icon: ClipboardList, color: 'blue' },
    { label: 'Raised', value: raised, icon: AlertCircle, color: 'orange' },
    { label: 'Pending', value: pending, icon: Clock3, color: 'purple' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'green' },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-heading heading-with-action">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Here's what's happening with your tasks today.</p>
        </div>

        <Link to="/tasks/new" className="primary-button">
          <Plus size={18} /> Create task
        </Link>
      </div>

      <div className="stats-grid">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div className="stat-card" key={label}>
            <div className={`stat-icon stat-${color}`}>
              <Icon size={21} />
            </div>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
            <ArrowUpRight className="stat-arrow" size={18} />
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-card chart-card">
          <div className="card-heading">
            <div>
              <h2>Task distribution</h2>
              <p>Overview of your task statuses</p>
            </div>
          </div>

          {total === 0 ? (
            <div className="chart-empty">
              <ClipboardList size={28} />
              <p>No task data available yet.</p>
            </div>
          ) : (
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={88}
                    paddingAngle={4}
                  >
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[
                          ['Raised', 'Pending', 'Closed'].indexOf(entry.name)
                        ]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="chart-legend">
                {chartData.map((item) => (
                  <div key={item.name}>
                    <span style={{
                      background: COLORS[
                        ['Raised', 'Pending', 'Closed'].indexOf(item.name)
                      ],
                    }} />
                    {item.name}
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="dashboard-card progress-card">
          <div className="card-heading">
            <div>
              <h2>Completion progress</h2>
              <p>Your overall productivity</p>
            </div>
          </div>

          <div className="progress-number">
            {total ? Math.round((completed / total) * 100) : 0}%
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${total ? (completed / total) * 100 : 0}%`,
              }}
            />
          </div>

          <p className="progress-caption">
            {completed} of {total} tasks completed
          </p>

          <Link to="/completed" className="text-link">
            View completed tasks →
          </Link>
        </section>
      </div>

      <section className="dashboard-card recent-card">
        <div className="card-heading">
          <div>
            <h2>Recent tasks</h2>
            <p>Your latest created tasks</p>
          </div>
          <Link to="/tasks" className="text-link">View all →</Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="chart-empty">
            <p>You haven't created any tasks yet.</p>
            <Link to="/tasks/new" className="text-link">
              Create your first task →
            </Link>
          </div>
        ) : (
          <div className="recent-list">
            {recentTasks.map((task) => (
              <Link
                to={`/tasks/${task.id}`}
                className="recent-task"
                key={task.id}
              >
                <div className="recent-task-icon">
                  <ClipboardList size={19} />
                </div>
                <div className="recent-task-info">
                  <strong>{task.title}</strong>
                  <span>
                    {task.category} · Due {formatDate(task.dueDate)}
                  </span>
                </div>
                <span className={`status-badge status-${task.status.toLowerCase()}`}>
                  {task.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
