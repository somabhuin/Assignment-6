
export const TASK_PRIORITIES = ['High', 'Medium', 'Low'];

export const TASK_CATEGORIES = ['Academic', 'Personal'];

export const TASK_STATUSES = ['Raised', 'Pending', 'Closed'];

export function getInitialTasks() {
  try {
    const savedTasks = localStorage.getItem('assignment6_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem('assignment6_tasks', JSON.stringify(tasks));
}

export function createTaskId() {
  return `TASK-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function formatDate(date) {
  if (!date) return 'Not set';

  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
