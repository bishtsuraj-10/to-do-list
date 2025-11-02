// === Select Important Elements ===
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const searchBox = document.getElementById("search");
const modeToggle = document.getElementById("mode-toggle");
const dateDisplay = document.getElementById("date");

// === Show Today's Date ===
const today = new Date();
dateDisplay.textContent = today.toDateString();

// === Load Saved Tasks from Local Storage ===
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks(tasks);

// === Add New Task ===
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks(tasks);
  taskInput.value = "";
});

// === Render Tasks on Screen ===
function renderTasks(taskArray) {
  taskList.innerHTML = "";

  taskArray.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    // === Mark Complete on Click ===
    li.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks(tasks);
    });

    // === Delete Button ===
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.classList.add("delete-btn");
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent triggering complete toggle
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks(tasks);
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

// === Save Tasks to Local Storage ===
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// === Search Filter ===
searchBox.addEventListener("keyup", () => {
  const searchText = searchBox.value.toLowerCase();
  const filtered = tasks.filter(t => t.text.toLowerCase().includes(searchText));
  renderTasks(filtered);
});

// === Dark Mode Toggle ===
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});