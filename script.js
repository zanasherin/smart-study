let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){
      let subject = document.getElementById("subject").value;
      let topic = document.getElementById("topic").value;
      let deadline = document.getElementById("deadline").value;
      let priority = document.getElementById("priority").value;

      if(subject === "" || topic === ""){
            alert("Enter subject and topic");
            return;
      }

      let task = {subject, topic, deadline, priority, completed:false};
      tasks.push(task);
      localStorage.setItem("tasks",JSON.stringify(tasks));
      displayTasks();
}

function displayTasks(){
        let list = document.getElementById("taskList");
        list.innerHTML="";
        tasks.forEach(function(task,index){
             let li = document.createElement("li");
             li.innerHTML = task.subject+" - "+task.topic+" - "+task.deadline+" - "+task.priority+
" <button onclick='completeTask("+index+")'>&#10003;</button>"+
" <button onclick='deleteTask("+index+")'>&#10005;</button>";

             if(task.completed) li.style.textDecoration="line-through";
            list.appendChild(li);
        });
updateProgress();
}

function completeTask(index){
tasks[index].completed = !tasks[index].completed;
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}

function deleteTask(index){
tasks.splice(index,1);
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}

function updateProgress(){
let completed = tasks.filter(t=>t.completed).length;
let total = tasks.length;
document.getElementById("progressText").innerText = "Progress: "+completed+"/"+total;
let percent = total ? (completed/total)*100 : 0;
document.getElementById("progressFill").style.width = percent+"%";
}

displayTasks();

// Timer
let time = 0;
let timer = null;

function startTimer(){
let minutesInput = document.getElementById("minutes").value;
if(minutesInput===""){alert("Enter minutes"); return;}
if(timer!==null) return; // prevent multiple timers
if(time===0) time = minutesInput*60;
timer = setInterval(function(){
let minutes = Math.floor(time/60);
let seconds = time%60;
if(seconds<10) seconds="0"+seconds;
document.getElementById("time").innerText = minutes+":"+seconds;
time--;
if(time<0){clearInterval(timer); timer=null;}
},1000);
}

function pauseTimer(){clearInterval(timer); timer=null;}
function resetTimer(){clearInterval(timer); timer=null; time=0; document.getElementById("time").innerText="00:00"; document.getElementById("minutes").value="";}