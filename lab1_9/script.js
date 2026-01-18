let tasks = [
  { title: "Do Homework", isUrgent: true },
  { title: "Wash dishes", isUrgent: false },
];

const container = document.getElementById('tasks-container');
function renderTasks(){
  for(let i = 0 ; i < tasks.length; i++){
    const ele = document.createElement('div');
    ele.innerText = tasks[i].title;
    (tasks[i].isUrgent)?ele.style.color = "red":ele.style.color = "black";
    container.appendChild(ele);
  }
}

renderTasks();
