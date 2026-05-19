const api = "http://localhost:5000/tasks";

async function getTasks() {
    const res = await fetch(api);
    const tasks = await res.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${task.title}
            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

async function addTask() {
    const input = document.getElementById("taskInput");

    await fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: input.value
        })
    });

    input.value = "";

    getTasks();
}

async function deleteTask(id) {
    await fetch(`${api}/${id}`, {
        method: "DELETE"
    });

    getTasks();
}

getTasks();