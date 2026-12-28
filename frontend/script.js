const API = "/api";

async function loadTasks() {
    const response = await fetch(`${API}/tasks`);
    const tasks = await response.json();

    document.getElementById("taskList").innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title;
        document.getElementById("taskList").appendChild(li);
    });
}

async function addTask() {
    const title = document.getElementById("taskInput").value;

    await fetch(`${API}/tasks`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title})
    });

    document.getElementById("taskInput").value = "";
    loadTasks();
}

loadTasks();
