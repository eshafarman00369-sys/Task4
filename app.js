// State Management
let tasks = JSON.parse(localStorage.getItem('taskflow_tasks')) || [];
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const taskList = document.getElementById('task-list');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const taskCounter = document.getElementById('task-counter');
const clearCompletedBtn = document.getElementById('clear-completed');
const themeToggleBtn = document.getElementById('theme-toggle');

// Save to LocalStorage
function saveTasks() {
  localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
}

// Render Tasks to DOM
function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    const matchesFilter =
      currentFilter === 'all' ||
      (currentFilter === 'completed' && task.completed) ||
      (currentFilter === 'pending' && !task.completed);

    const matchesSearch = task.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<li class="empty-state">No tasks found. Add a task to get started!</li>`;
  } else {
    filteredTasks.forEach(task => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;

      li.innerHTML = `
        <div class="task-left">
          <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})" />
          <span class="task-text">${escapeHTML(task.text)}</span>
          <span class="badge ${task.priority}">${task.priority}</span>
        </div>
        <button class="delete-btn" onclick="deleteTask(${task.id})" aria-label="Delete task">✕</button>
      `;
      taskList.appendChild(li);
    });
  }

  updateCounter();
}

// Prevent XSS Injection
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Update Pending Counter
function updateCounter() {
  const remaining = tasks.filter(t => !t.completed).length;
  taskCounter.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} remaining`;
}

// Add New Task
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    priority: prioritySelect.value,
    completed: false
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = '';
});

// Toggle Complete Status
window.toggleTask = function(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
};

// Delete Task
window.deleteTask = function(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
};

// Filter Buttons
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Search Input
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderTasks();
});

// Clear Completed Tasks
clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
});

// Dark/Light Theme Toggle
themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('taskflow_theme', isDark ? 'dark' : 'light');
});

// Load Saved Theme on Startup
if (localStorage.getItem('taskflow_theme') === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggleBtn.textContent = '☀️';
}

// Initial Render
renderTasks();
