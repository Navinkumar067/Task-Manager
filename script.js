const input = document.getElementById("taskInput");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");
const clearAll = document.getElementById("clearAll");
const clearCompleted = document.getElementById("clearCompleted");
const downloadBtn = document.getElementById("downloadTasks");
const themeSwitch = document.getElementById("themeSwitch");
const quote = document.getElementById("quote");
const modeText = document.getElementById("modeText");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Quotes
const quotes = [
  "✨ Stay focused and never give up!",
  "💪 Do something today your future self will thank you for.",
  "🌈 One small step each day makes a big change.",
  "🚀 Productivity is the key to success!",
  "🌟 Don’t watch the clock, do what it does — keep going."
];
quote.textContent = quotes[Math.floor(Math.random() * quotes.length)];

// Save tasks
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update progress bar
function updateProgress() {
  if (tasks.length === 0) {
    progressBar.style.width = "0%";
    return;
  }
  const done = tasks.filter(t => t.done).length;
  const percent = (done / tasks.length) * 100;
  progressBar.style.width = percent + "%";
}

// Render list
function render() {
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");
    if (t.due && new Date(t.due) < new Date() && !t.done) li.classList.add("overdue");

    li.innerHTML = `
      <span>${t.text} <small>(${t.due || "No due"})</small></span>
      <span class="tag ${t.category}">${t.category}</span>
      <div class="action-btns">
        <button onclick="toggle(${i})">✔</button>
        <button onclick="removeTask(${i})">🗑️</button>
      </div>
    `;
    list.appendChild(li);
  });
  updateProgress();
  save();
}

function addTask() {
  const text = input.value.trim();
  if (!text) return alert("Enter a task!");
  const newTask = {
    text,
    category: category.value,
    due: dueDate.value,
    done: false
  };
  tasks.push(newTask);
  input.value = "";
  dueDate.value = "";
  render();
}

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  render();
}

function removeTask(i) {
  tasks.splice(i, 1);
  render();
}

clearAll.addEventListener("click", () => {
  if (confirm("Clear all tasks?")) {
    tasks = [];
    render();
  }
});

clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  render();
});

// Export tasks
downloadBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "MyTasks.txt";
  link.click();
});

// Dark mode
function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  modeText.textContent = isDark ? "🌙 Dark Mode" : "☀️ Light Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

themeSwitch.addEventListener("change", toggleTheme);

// Load theme from localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeSwitch.checked = true;
  modeText.textContent = "🌙 Dark Mode";
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", e => e.key === "Enter" && addTask());

render();
