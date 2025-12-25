function addTask() {
    const taskInput = document.getElementById("taskInput");
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;

    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("pending");


    const span = document.createElement("span");
    span.innerHTML = `
        <strong>${taskText}</strong><br>
        <small>${category} | Priority: ${priority}</small>
    `;

    span.onclick = function () {
    span.classList.toggle("completed");

    if (li.classList.contains("pending")) {
        li.classList.remove("pending");
        li.classList.add("done");
    } else {
        li.classList.remove("done");
        li.classList.add("pending");
    }
};


    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = function () {
        const newTask = prompt("Edit task:", taskText);
        if (newTask) {
            span.innerHTML = `
                <strong>${newTask}</strong><br>
                <small>${category} | Priority: ${priority}</small>
            `;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}
