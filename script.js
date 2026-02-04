function updateProgress() {
    const tasks = document.querySelectorAll("li");
    const completed = document.querySelectorAll("li.completed");
    const bar = document.getElementById("progress-bar");

    if (tasks.length === 0) {
        bar.style.width = "0%";
        return;
    }

    const percent = (completed.length / tasks.length) * 100;
    bar.style.width = percent + "%";
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task-left">
            <span>📌</span>
            <span>${text}</span>
        </div>
        <span class="delete">🗑️</span>
    `;

    li.onclick = function () {
        li.classList.toggle("completed");
        updateProgress();
    };

    li.querySelector(".delete").onclick = function (e) {
        e.stopPropagation();
        li.remove();
        updateProgress();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
    updateProgress();
}
