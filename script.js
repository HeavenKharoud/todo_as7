function addTask() {
    // 1. Get input values
    const titleInput = document.getElementById('taskTitle');
    const descInput = document.getElementById('taskDesc');
    const title = titleInput.value.trim();
    const desc = descInput.value.trim();
    const taskList = document.getElementById('taskList');

    // Validation: Ensure that title isn't empty
    if (title === "") {
        alert("Please enter a task title!");
        return;
    }

    // 2. Create the Task Div
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-item';

    // 3. Set Inner HTML (Title, Description, and Buttons)
    taskDiv.innerHTML = `
        <div class="task-content">
            <h3>${title}</h3>
            <p>${desc}</p>
        </div>
        <div class="task-actions">
            <button class="btn-complete" onclick="toggleComplete(this)">Mark as Completed</button>
            <button class="btn-edit" onclick="editTask(this)">Edit</button>
            <button class="btn-delete" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    // 4. Append to list and clear inputs
    taskList.appendChild(taskDiv);
    titleInput.value = "";
    descInput.value = "";
}

// Function to Mark as Completed/Incomplete
function toggleComplete(button) {
    const taskDiv = button.parentElement.parentElement; // Go up to .task-item
    taskDiv.classList.toggle('completed');

    if (taskDiv.classList.contains('completed')) {
        button.innerText = "Mark as Incomplete";
        button.style.backgroundColor = "#999"; // Grey out button
    } else {
        button.innerText = "Mark as Completed";
        button.style.backgroundColor = "#6B8E23"; // Reset to green
    }
}

// Function to Delete Task
function deleteTask(button) {
    const taskDiv = button.parentElement.parentElement;
    
    // Optional: Add a cute fade-out effect before removing
    taskDiv.style.opacity = '0';
    setTimeout(() => {
        taskDiv.remove();
    }, 300); // Wait 300ms for fade out
}

// Function to Edit Task
function editTask(button) {
    const taskDiv = button.parentElement.parentElement;
    const contentDiv = taskDiv.querySelector('.task-content');
    const actionsDiv = taskDiv.querySelector('.task-actions');

    // Get current text
    const currentTitle = contentDiv.querySelector('h3').innerText;
    const currentDesc = contentDiv.querySelector('p').innerText;

    // Replace text with inputs
    contentDiv.innerHTML = `
        <input type="text" class="edit-input edit-title" value="${currentTitle}">
        <input type="text" class="edit-input edit-desc" value="${currentDesc}">
        <button class="btn-save" onclick="saveTask(this)">Save Changes</button>
    `;

    // Hide the action buttons while editing
    actionsDiv.style.display = 'none';
}

// Function to Save Edited Task
function saveTask(button) {
    const contentDiv = button.parentElement;
    const taskDiv = contentDiv.parentElement;
    const actionsDiv = taskDiv.querySelector('.task-actions');

    // Get new values
    const newTitle = contentDiv.querySelector('.edit-title').value;
    const newDesc = contentDiv.querySelector('.edit-desc').value;

    if (newTitle.trim() === "") {
        alert("Task title cannot be empty!");
        return;
    }

    // Revert to static text
    contentDiv.innerHTML = `
        <h3>${newTitle}</h3>
        <p>${newDesc}</p>
    `;

    // Show action buttons again
    actionsDiv.style.display = 'flex';
}