let tasks = [];

function addItem() {
  let description = document.getElementById("description").value.trim();
  let priority = document.getElementById("priority").value;

  if (description === "") {
    alert("Please enter a task");
    return;
  }

  // 2- Create task 
  let task = {
    description: description,
    priority: priority
  };

  // 3- Store in array
  tasks.push(task);

  // 4- Show tasks on page
  displayTasks();

  // 5- Clear input
  document.getElementById("description").value = "";
}

function displayTasks() {
  // Check if task list exists
  let taskList = document.getElementById("taskList");
  if (!taskList) {
    taskList = document.createElement("ul");
    taskList.id = "taskList";
    document.querySelector(".container").appendChild(taskList);
  }

  // Clear previous tasks
  taskList.innerHTML = "";

  // Add all tasks
  tasks.forEach((task) => {
    let li = document.createElement("li");
    li.textContent = `${task.description} (${task.priority})`;
    li.style.color = task.priority === "High" ? "red" : "green";
    taskList.appendChild(li);
  });
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
