function registerUser() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("error");

    if (name === "" || email === "" || password === "") {
        error.innerText = "All fields are required";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

  
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            error.innerText = "Email already registered";
            return;
        }
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");
    window.location.href = "index.html";
}


function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("error");

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let found = false;

    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            localStorage.setItem("loggedInUser", JSON.stringify(users[i]));
            found = true;
            break;
        }
    }

    if (found) {
        window.location.href = "dashboard.html";
    } else {
        error.innerText = "Invalid Email or Password";
    }
}


let loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedUser === null && window.location.pathname.includes("dashboard")) {
    window.location.href = "index.html";
}

let allTasks = JSON.parse(localStorage.getItem("tasks")) || {};

if (loggedUser && allTasks[loggedUser.email] === undefined) {
    allTasks[loggedUser.email] = {
        pending: [],
        completed: []
    };
}

function addTask() {
    let title = prompt("Enter Task Title");
    let desc = prompt("Enter Description");

    if (title === "" || title === null) return;

    let task = {
        title: title,
        description: desc
    };

    allTasks[loggedUser.email].pending.push(task);
    saveTasks();
}


function displayTasks() {
    if (!loggedUser) return;

    let pendingBox = document.getElementById("pendingTasks");
    let completedBox = document.getElementById("completedTasks");

    pendingBox.innerHTML = "";
    completedBox.innerHTML = "";

    let pending = allTasks[loggedUser.email].pending;
    let completed = allTasks[loggedUser.email].completed;


    for (let i = 0; i < pending.length; i++) {
        pendingBox.innerHTML += `
            <div class="task">
                <div>
                    <b>#${i + 1} ${pending[i].title}</b><br>
                    ${pending[i].description}
                </div>
                <div>
                    <button class="edit" onclick="editTask(${i}, 'pending')">Edit</button>
                    <button class="complete" onclick="markCompleted(${i})">Done</button>
                    <button class="delete" onclick="deleteTask(${i}, 'pending')">Delete</button>
                </div>
            </div>
        `;
    }

    for (let i = 0; i < completed.length; i++) {
        completedBox.innerHTML += `
            <div class="task">
                <div>
                    <b>#${i + 1} ${completed[i].title}</b><br>
                    ${completed[i].description}
                </div>
                <div>
                    <button class="edit" onclick="editTask(${i}, 'completed')">Edit</button>
                    <button class="delete" onclick="deleteTask(${i}, 'completed')">Delete</button>
                </div>
            </div>
        `;
    }
}

function editTask(index, type) {
    let task = allTasks[loggedUser.email][type][index];

    let newTitle = prompt("Edit Title", task.title);
    let newDesc = prompt("Edit Description", task.description);

    if (newTitle !== null && newTitle !== "") {
        task.title = newTitle;
    }
    if (newDesc !== null && newDesc !== "") {
        task.description = newDesc;
    }

    saveTasks();
}

function markCompleted(index) {
    let task = allTasks[loggedUser.email].pending[index];
    allTasks[loggedUser.email].completed.push(task);
    allTasks[loggedUser.email].pending.splice(index, 1);
    saveTasks();
}

function deleteTask(index, type) {
    allTasks[loggedUser.email][type].splice(index, 1);
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(allTasks));
    displayTasks();
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

displayTasks();