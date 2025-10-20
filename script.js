const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const quoteDiv = document.getElementById("quote");
const themeToggle = document.getElementById("theme-toggle");
const taskDate = document.getElementById("task-date");
const taskCategory = document.getElementById("task-category");
const filterCategory = document.getElementById("filter-category");
const streakDisplay = document.getElementById("streak-display");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let streak = 0; 
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}
const dailyQuotes = [
  "Small steps daily lead to big results.",
  "Stay focused, your future self will thank you.",
  "You don’t have to be extreme, just consistent.",
  "Discipline beats motivation.",
  "Progress, not perfection."
];
quoteDiv.textContent = dailyQuotes[Math.floor(Math.random() * dailyQuotes.length)];
const categoryQuotes = {
  Work: [
    "Focus on what matters and success will follow.",
    "Push yourself, because no one else will do it for you.",
    "Work hard in silence, let success make the noise."
  ],
  Study: [
    "Every study session counts toward your future.",
    "Knowledge is power, keep learning.",
    "One step at a time, one concept at a time."
  ],
  Personal: [
    "Take care of yourself and your dreams will follow.",
    "Small habits lead to big changes.",
    "Believe in yourself and all that you are."
  ]
};
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const date = taskDate.value;
  const category = taskCategory.value;
  if (!text) return alert("Enter task name!");

  const quotesArray = categoryQuotes[category] || [];
  const motivation = quotesArray[Math.floor(Math.random() * quotesArray.length)] || "";

  const task = { text, date, category, completed: false, motivation };
  tasks.push(task);
  saveTasks();
  renderTasks();
  taskInput.value = "";
  taskDate.value = "";
});
filterCategory.addEventListener("change", renderTasks);
function renderTasks() {
  const filter = filterCategory.value;
  taskList.innerHTML = "";

  const sortedTasks = tasks
    .filter(t => filter === "All" || t.category === filter)
    .sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(a.date) - new Date(b.date);
    });

  sortedTasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const todayDate = new Date().toISOString().split("T")[0];
    const isToday = task.date && task.date.startsWith(todayDate);
    li.style.borderLeftColor = isToday ? "#ff595e" : (task.completed ? "#4caf50" : "var(--accent)");

    li.innerHTML = `
      <div class="task-info">
        <span>${task.text}</span>
        <div class="task-meta">
          ${task.category} | ${task.date ? new Date(task.date).toLocaleString() : "No date"}
        </div>
        <div class="task-motivation">${task.motivation}</div>
      </div>
      <div class="task-buttons">
        <button onclick="toggleComplete(${i})">✅</button>
        <button onclick="editTask(${i})">✏️</button>
        <button onclick="deleteTask(${i})">🗑️</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}
window.toggleComplete = function (i) {
  tasks[i].completed = !tasks[i].completed;

  if (tasks[i].completed) {
    streak++; 
    streakDisplay.textContent = `🔥 Streak: ${streak}`;
    launchConfetti();
    const quotesArray = categoryQuotes[tasks[i].category] || [];
    if (quotesArray.length > 0) {
      const newQuote = quotesArray[Math.floor(Math.random() * quotesArray.length)];
      tasks[i].motivation = newQuote;
    }
  }

  saveTasks();
  renderTasks();
};

window.editTask = function (i) {
  const newText = prompt("Edit task:", tasks[i].text);
  if (newText !== null) {
    tasks[i].text = newText.trim();
    saveTasks();
    renderTasks();
  }
};

window.deleteTask = function (i) {
  tasks.splice(i, 1);
  saveTasks();
  renderTasks();
};

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function launchConfetti() {
  const end = Date.now() + 1000;
  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
renderTasks();
streakDisplay.textContent = `🔥 Streak: ${streak}`;
