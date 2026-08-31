function updateProgress() {

    const checkboxes = document.querySelectorAll(
        '#taskList input[type="checkbox"]'
    );

    const completed = document.querySelectorAll(
        '#taskList input[type="checkbox"]:checked'
    );

    const total = checkboxes.length;

    const completedCount = completed.length;

    let percentage = 0;

    if (total > 0) {
        percentage = Math.round(
            (completedCount / total) * 100
        );
    }

    document.getElementById("progress").textContent =
        percentage + "%";

    document.getElementById("totalTasks").textContent =
        total;

    document.getElementById("completedTasks").textContent =
        completedCount;

    document.getElementById("progressText").textContent =
        completedCount + " of " + total +
        " tasks completed today.";
}


function addTask() {

    const taskName = prompt(
        "Enter your new study task:"
    );

    if (!taskName) {
        return;
    }

    const taskList =
        document.getElementById("taskList");

    const task = document.createElement("div");

    task.className = "task";

    task.innerHTML = `
        <input type="checkbox" onchange="updateProgress()">

        <div>
            <strong>${taskName}</strong>
            <p>New study task</p>
        </div>

        <span>Study</span>
    `;

    taskList.appendChild(task);

    updateProgress();
}


function focusTasks() {

    document.getElementById("tasks")
        .scrollIntoView({
            behavior: "smooth"
        });
}


updateProgress();
