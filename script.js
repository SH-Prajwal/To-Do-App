document.addEventListener("DOMContentLoaded", function () {
  const todoInput = document.getElementById("todo-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => {
    render(task);
  });

  function render(task) {
    const todoTask = document.createElement("li");
    const btn = document.createElement("button");
    todoTask.setAttribute("data-id", task.id);
    if (task.isCompleted) todoTask.classList.add("completed");
    todoTask.textContent = task.task;
    btn.textContent = "Delete";
    todoTask.appendChild(btn);
    todoTask.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.isCompleted = !task.isCompleted;
      todoTask.classList.toggle("completed");
      saveTasks();
    });
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      todoTask.remove();
      saveTasks();
    });
    todoList.appendChild(todoTask);
  }

  addTaskBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") {
      return;
    }
    const newTask = {
      id: Date.now(),
      task: taskText,
      isCompleted: false,
    };
    tasks.push(newTask);
    saveTasks();
    todoInput.value = "";
    render(newTask);
    console.log(tasks);
  });

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
