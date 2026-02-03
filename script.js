const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  if (taskInput.value === "") return;

  const li = document.createElement("li");
  li.textContent = taskInput.value;

  li.onclick = function () {
    li.remove();
  };

  taskList.appendChild(li);
  taskInput.value = "";
}
