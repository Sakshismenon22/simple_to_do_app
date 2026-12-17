const STORAGE_KEY = 'taskflow-tasks-v1';
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const emptyState = document.querySelector('#empty-state');
const summary = document.querySelector('#task-summary');
const filters = document.querySelectorAll('.filter');
const clearCompletedButton = document.querySelector('#clear-completed');
let currentFilter = 'all';
let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(task => task && typeof task.id === 'string' && typeof task.text === 'string') : [];
  } catch { return []; }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }

function render() {
  const activeCount = tasks.filter(task => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  document.querySelector('#all-count').textContent = tasks.length;
  document.querySelector('#active-count').textContent = activeCount;
  document.querySelector('#completed-count').textContent = completedCount;
  summary.textContent = activeCount === 1 ? 'You have 1 task to focus on' : `You have ${activeCount} tasks to focus on`;
  const visibleTasks = tasks.filter(task => currentFilter === 'all' || (currentFilter === 'active' && !task.completed) || (currentFilter === 'completed' && task.completed));
  list.replaceChildren();
  emptyState.hidden = visibleTasks.length !== 0;
  if (!visibleTasks.length) {
    emptyState.querySelector('h3').textContent = tasks.length === 0 ? 'Nothing on your list yet' : 'No tasks in this view';
    emptyState.querySelector('p').textContent = tasks.length === 0 ? 'Add a task above and take the first step.' : 'Try another filter to see your tasks.';
  }
  for (const task of visibleTasks) {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' done' : ''}`;
    const checkbox = document.createElement('button');
    checkbox.className = 'task-check'; checkbox.type = 'button';
    checkbox.setAttribute('aria-label', task.completed ? 'Mark task active' : 'Mark task completed');
    checkbox.setAttribute('aria-pressed', String(task.completed));
    checkbox.textContent = task.completed ? '✓' : '';
    checkbox.addEventListener('click', () => toggleTask(task.id));
    const text = document.createElement('span'); text.className = 'task-text'; text.textContent = task.text;
    const actions = document.createElement('div'); actions.className = 'task-actions';
    const edit = document.createElement('button'); edit.className = 'icon-button'; edit.type = 'button'; edit.textContent = '✎';
    edit.setAttribute('aria-label', 'Edit task'); edit.addEventListener('click', () => editTask(task.id));
    const remove = document.createElement('button'); remove.className = 'icon-button delete'; remove.type = 'button'; remove.textContent = '×';
    remove.setAttribute('aria-label', 'Delete task'); remove.addEventListener('click', () => deleteTask(task.id));
    actions.append(edit, remove); item.append(checkbox, text, actions); list.append(item);
  }
}
function addTask(text) {
  tasks.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, text, completed: false, createdAt: new Date().toISOString() });
  saveTasks(); render();
}
function toggleTask(id) { tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task); saveTasks(); render(); }
function editTask(id) {
  const task = tasks.find(item => item.id === id); if (!task) return;
  const updated = window.prompt('Edit your task:', task.text); if (updated === null) return;
  const text = updated.trim(); if (!text) return;
  tasks = tasks.map(item => item.id === id ? { ...item, text } : item); saveTasks(); render();
}
function deleteTask(id) { tasks = tasks.filter(task => task.id !== id); saveTasks(); render(); }

form.addEventListener('submit', event => {
  event.preventDefault(); const text = input.value.trim(); if (!text) return;
  addTask(text); input.value = ''; input.focus();
});
filters.forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filters.forEach(filter => {
    const selected = filter === button; filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  render();
}));
clearCompletedButton.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed); saveTasks(); render();
});
document.querySelector('#today').textContent = new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date());
render();