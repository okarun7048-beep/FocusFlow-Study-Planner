const STORAGE_KEY = "focusflow-tasks-v1";
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const subjectInput = document.querySelector("#subjectInput");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const filters = [...document.querySelectorAll(".filter")];

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function updateSummary() {
  const completed = tasks.filter(task => task.done).length;
  document.querySelector("#totalCount").textContent = tasks.length;
  document.querySelector("#doneCount").textContent = completed;
  document.querySelector("#todoCount").textContent = tasks.length - completed;
}
function renderTasks() {
  taskList.replaceChildren();
  const visible = tasks.filter(task =>
    currentFilter === "all" ||
    (currentFilter === "done" && task.done) ||
    (currentFilter === "todo" && !task.done)
  );
  emptyState.hidden = visible.length > 0;
  visible.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.title} ${task.done ? "incomplete" : "complete"}`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const copy = document.createElement("div");
    copy.className = "task-copy";
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = `${task.subject} · Added ${task.created}`;
    copy.append(title, meta);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${task.title}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, copy, remove);
    taskList.append(item);
  });
  updateSummary();
}
taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;
  tasks.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    subject: subjectInput.value,
    done: false,
    created: new Date().toLocaleDateString()
  });
  saveTasks();
  taskForm.reset();
  taskInput.focus();
  renderTasks();
});
filters.forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  filters.forEach(filter => filter.classList.toggle("active", filter === button));
  renderTasks();
}));
document.querySelector("#todayLabel").textContent =
  new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

// A simple 25-minute focus timer.
let remaining = 25 * 60;
let timerId = null;
const timerDisplay = document.querySelector("#timerDisplay");
const startButton = document.querySelector("#startTimer");
function showTime() {
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}
startButton.addEventListener("click", () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    startButton.textContent = "Resume";
    return;
  }
  if (remaining === 0) remaining = 25 * 60;
  startButton.textContent = "Pause";
  timerId = setInterval(() => {
    remaining -= 1;
    showTime();
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      startButton.textContent = "Start again";
      document.title = "Focus session complete — FocusFlow";
    }
  }, 1000);
});
document.querySelector("#resetTimer").addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  remaining = 25 * 60;
  startButton.textContent = "Start";
  document.title = "FocusFlow — Study Planner";
  showTime();
});
showTime();
renderTasks();
