let enter = document.getElementById('inputTask');
let addBtn = document.getElementById('addTaskBtn');
let taskList = document.getElementById('taskList');

window.addEventListener('load', function() {
    loadTasks();
});

addBtn.addEventListener('click', function() {
    if (enter.value !== '') {
        let li = document.createElement('li');
        li.innerHTML = `<input type = "checkbox"> ${enter.value} <span class ="deleteBtn"> &times;</span>`;
        taskList.appendChild(li);
        enter.value = '';
        saveTasks();
    }
});

taskList.addEventListener('click', function(e) {
    if (e.target.classList.contains('deleteBtn')) {
        e.target.parentElement.remove();
        saveTasks();
    } else if (e.target.type === 'checkbox') {
        saveTasks();
    }
});

//Function to save tasks to local storage

function saveTasks() {
    let tasks = [];
    let allTasks = taskList.querySelectorAll('li');

    allTasks.forEach(function(task) {
        let checkbox = task.querySelector('input[type="checkbox"]');
        let taskEnter = task.textContent.replace('×', '').trim();
        tasks.push({
            text: taskEnter,
            completed: checkbox.checked
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

//Function to load tasks from local storage
function loadTasks() {
    taskList.innerHTML = '';
    let tasks = localStorage.getItem('tasks');
    if (tasks) {
        tasks = JSON.parse(tasks);
        tasks.forEach(function(taskObj) {
            let li = document.createElement('li');
            li.innerHTML = `<input type = "checkbox" ${taskObj.completed ? 'checked' : ''}> ${taskObj.text} <span class ="deleteBtn"> &times;</span>`;
            taskList.appendChild(li);
        });
    }
}