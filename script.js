function addTask(){

let taskInput = document.getElementById("taskInput");
let taskTime = document.getElementById("taskTime");

let task = taskInput.value;
let time = taskTime.value;

if(task === "") return;

let li = document.createElement("li");

let taskText = document.createElement("span");
taskText.innerText = task + " (" + time + ")";

taskText.onclick = function(){
li.classList.toggle("completed");
}

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "X";

deleteBtn.onclick = function(){
li.remove();
}

li.appendChild(taskText);
li.appendChild(deleteBtn);

document.getElementById("taskList").appendChild(li);

taskInput.value="";
taskTime.value="";
}