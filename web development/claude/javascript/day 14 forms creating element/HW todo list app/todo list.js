let form = document.querySelector("#todoForm");
let todoInput = document.querySelector("#todoInput");
let todoList = document.querySelector("#todoList");

form.addEventListener("submit", function(event){
    event.preventDefault();
    
    let taskText = todoInput.value;
    
    let new1 = document.createElement("li");
    new1.textContent = taskText;           
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    
    deleteBtn.addEventListener("click", function() {
        new1.remove();                         
    });
    
    new1.appendChild(deleteBtn);              
    
    todoList.appendChild(new1);               
    
    todoInput.value = "";
});