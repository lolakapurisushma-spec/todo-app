let input=document.getElementById("taskInput");
let addbtn=document.getElementById("addbtn");
let tasklist=document.getElementById("tasklist");
let taskStars=document.getElementById("taskStars");
let tasks=
JSON.parse(localStorage.getItem("tasks"))||[];
window.onload=function(){
    tasks.forEach(task=>{
        createTaskElement(task.text,task.completed);
    });
    updateTaskStars();};
addbtn.addEventListener("click",function(){
    let tasktest=input.value;
    if(tasktest===""){
        alert("please enter a task");
        return;
    }
    tasks.push({text:tasktest,completed:false});
    localStorage.setItem("tasks",JSON.stringify(tasks));
    createTaskElement(tasktest,false);
    
    input.value="";
    updateTaskStars();
});

function createTaskElement(taskText,iscompleted){
    let li=document.createElement("li");
    li.textContent=taskText+" ";

    if(iscompleted){
        li.classList.add("completed");
    }

    li.addEventListener("click",function(){
        li.classList.toggle("completed");
        let  index=Array.from(tasklist.children).indexOf(li);
        tasks[index].completed=!tasks[index].completed;
        localStorage.setItem("tasks",JSON.stringify(tasks));
    });
    let delbtn=document.createElement("button");
    delbtn.textContent="delete";
    delbtn.addEventListener("click",function(event){
        event.stopPropagation();
        let index=Array.from(tasklist.children).indexOf(li);
        tasks.splice(index,1);
        li.remove();
        updateTaskStars();
        localStorage.setItem("tasks",JSON.stringify(tasks));
       

    });




    
    
    li.appendChild(delbtn);

    tasklist.appendChild(li);
   

}


function updateTaskStars(){
    let total=tasks.length;
    let completed=tasks.filter(task=>task.completed).length;
    let pending=total-completed;
    taskStars.textContent="Total: "+total+" | Completed: "+completed+" | Pending: "+pending;
}