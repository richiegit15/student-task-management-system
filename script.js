let tasks = [];


function addTask() {
const input = document.getElementById("taskInput");
const taskTitle = input.value.trim();


if (taskTitle === "") return;


const task = {
id: Date.now(),
title: taskTitle,
completed: false
};


tasks.push(task);
input.value = "";
displayTasks();
}

function displayTasks() {
const list = document.getElementById("taskList");
list.innerHTML = "";


tasks.forEach(task => {
const li = document.createElement("li");
li.textContent = task.title;


if (task.completed) li.classList.add("completed");


li.onclick = () => toggleTask(task.id);


const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.onclick = (e) => {
e.stopPropagation();
deleteTask(task.id);
};
  

li.appendChild(deleteBtn);
list.appendChild(li);
});
}


function toggleTask(id) {
tasks = tasks.map(task =>
task.id === id ? { ...task, completed: !task.completed } : task
);
displayTasks();
}


function deleteTask(id) {
tasks = tasks.filter(task => task.id !== id);
displayTasks();
}