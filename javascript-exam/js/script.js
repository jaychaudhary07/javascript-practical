

let taskForm = document.getElementById("taskForm");

let title = document.getElementById("title");
let description = document.getElementById("description");
let dueDate = document.getElementById("dueDate");
let priority = document.getElementById("priority");

let taskContainer = document.getElementById("taskContainer");

let searchInput = document.getElementById("searchInput");
let filterPriority = document.getElementById("filterPriority");

let submitBtn = document.getElementById("submitBtn");
let cancelBtn = document.getElementById("cancelBtn");
let formHeading = document.getElementById("formHeading");
let emptyMessage = document.getElementById("emptyMessage");




let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editId = null;



function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


function addTask() {

    let taskTitle = title.value.trim();
    let taskDescription = description.value.trim();
    let taskDate = dueDate.value;
    let taskPriority = priority.value;





    if (taskTitle === "" || taskDate === "") {

        alert("Please enter title and due date!");

        return;

    }



    let task = {

        id: Date.now(),

        title: taskTitle,

        description: taskDescription,

        dueDate: taskDate,

        priority: taskPriority

    };

    tasks.push(task);
    saveTasks();
    displayTasks();
    resetForm();




}
 




function displayTasks() {

    taskContainer.innerHTML = "";
    let search = searchInput.value.toLowerCase();
    let filter = filterPriority.value;

    let filteredTasks = tasks.filter((task) => {

        let searchMatch =
            task.title.toLowerCase().includes(search) ||
            task.description.toLowerCase().includes(search);

        let priorityMatch =
            filter === "all" || task.priority === filter;

        return searchMatch && priorityMatch;

    });

    if (filteredTasks.length === 0) {

        emptyMessage.classList.remove("d-none");

    } else {

        emptyMessage.classList.add("d-none");



    }

    filteredTasks.forEach((task) => {

        taskContainer.innerHTML += `

            <div class="task-card">
                <h5>${escapeHTML(task.title)}</h5>
                <p>${escapeHTML(task.description)}</p>
                <p>Due Date: ${escapeHTML(task.dueDate)}</p>
                <span class="priority ${task.priority}">
                    ${task.priority}
                </span>
                <br><br>
                <button class="btn btn-warning btn-sm"
                    onclick="editTask(${task.id})">
                    Edit
                </button>
                <button class="btn btn-danger btn-sm"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>

        `;



    });

}


function updateTask() {


    let task = tasks.find((item) => item.id === editId);

    if (title.value.trim() === "" || dueDate.value === "") {

        alert("Please enter title and due date!");
        return;

    }

    task.title = title.value.trim();
    task.description = description.value.trim();
    task.dueDate = dueDate.value;
    task.priority = priority.value;

    saveTasks();
    displayTasks();
    resetForm();

}

taskForm.addEventListener("submit", function(e) {

    e.preventDefault();

    if (editId === null) {

        addTask();

    } else {

        updateTask();

    }

});



displayTasks();