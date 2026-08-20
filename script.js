let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const listItem = document.createElement("li");

        // Task text
        const taskSpan = document.createElement("span");
        taskSpan.textContent = task.text;

        if (task.completed) {
            taskSpan.style.textDecoration = "line-through";
            taskSpan.style.opacity = "0.5";
        }

        // Priority
        const prioritySpan = document.createElement("small");
        prioritySpan.textContent =
            "Priority: " + (task.priority || "Low");

        // Complete button
        const completeButton = document.createElement("button");
        completeButton.textContent = "Complete";

        completeButton.onclick = function () {
            tasks[index].completed = true;
            saveTasks();
            displayTasks();
        };

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {

            const updatedTask = prompt(
                "Edit your task:",
                task.text
            );

            if (updatedTask !== null && updatedTask.trim() !== "") {
                tasks[index].text = updatedTask.trim();
                saveTasks();
                displayTasks();
            }
        };

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        // Add everything to task
        listItem.appendChild(taskSpan);
        listItem.appendChild(prioritySpan);
        listItem.appendChild(completeButton);
        listItem.appendChild(editButton);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    });

    // Task statistics
    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    const pendingTasks = document.getElementById("pendingTasks");

    const completedCount =
        tasks.filter(task => task.completed).length;

    const pendingCount =
        tasks.length - completedCount;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completedCount;
    pendingTasks.textContent = pendingCount;
}


// Add task
function addTask() {

    const taskInput = document.getElementById("taskInput");
    const priorityInput = document.getElementById("priorityInput");

    const taskText = taskInput.value.trim();
    const priority = priorityInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false,
        priority: priority
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
    priorityInput.value = "Low";
}


// Search tasks
function searchTasks() {

    const searchText = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const taskItems = document
        .getElementById("taskList")
        .getElementsByTagName("li");

    for (let i = 0; i < taskItems.length; i++) {

        const taskText = taskItems[i]
            .querySelector("span")
            .textContent
            .toLowerCase();

        if (taskText.includes(searchText)) {
            taskItems[i].style.display = "flex";
        } else {
            taskItems[i].style.display = "none";
        }
    }
}

displayTasks();