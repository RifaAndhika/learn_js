let currentEditElement = null;

document.addEventListener("DOMContentLoaded", () => {
  loadTaskFromLocalStorage();
});

// Load tasks
function loadTaskFromLocalStorage() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    const li = createTaskElement(task);
    document.querySelector("#todo-list").appendChild(li);
  });
}

// Create task element
function createTaskElement(task) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = task;

  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.classList.add("edit-btn");
  editButton.onclick = () => openModal(li, span);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("delete-btn");
  deleteButton.onclick = () => {
    li.remove();
    deleteTaskFromLocalStorage(task);
  };

  const buttons = document.createElement("div");
  buttons.classList.add("actions");
  buttons.appendChild(editButton);
  buttons.appendChild(deleteButton);

  li.appendChild(span);
  li.appendChild(buttons);

  return li;
}

// Open modal
function openModal(li, span) {
  currentEditElement = { li, span };
  document.getElementById("edit-task-input").value = span.textContent;
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-overlay").style.display = "block";
}

// Close modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.getElementById("modal-overlay").style.display = "none";
  currentEditElement = null;
}

// Add new task
function addTask() {
  const taskInput = document.getElementById("new-task");
  const task = taskInput.value.trim();

  if (task) {
    const li = createTaskElement(task);
    document.querySelector("#todo-list").appendChild(li);
    saveTaskToLocalStorage(task);
    taskInput.value = ""; // clear input
  }
}

// Save edited task
function saveTask() {
  const editedTask = document.getElementById("edit-task-input").value.trim();
  if (editedTask && currentEditElement) {
    const originalTask = currentEditElement.span.textContent;
    currentEditElement.span.textContent = editedTask;
    updateTaskInLocalStorage(originalTask, editedTask);
    closeModal();
  }
}

// LocalStorage Handlers
function saveTaskToLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTaskFromLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskInLocalStorage(originalTask, editedTask) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskIndex = tasks.indexOf(originalTask);
  if (taskIndex > -1) {
    tasks[taskIndex] = editedTask;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}
