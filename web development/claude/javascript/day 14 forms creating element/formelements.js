let form = document.querySelector("#myForm");
let taskInput = document.querySelector("#taskInput");
let taskList = document.querySelector("#taskList");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    let taskText = taskInput.value;
    
    let newItem = document.createElement("li");
    newItem.textContent = taskText;
    
    taskList.appendChild(newItem);
    
    taskInput.value = "";   // input box ን ባዶ አድርግ (ለሚቀጥለው task)
});
let item = document.querySelector("li");
item.remove();   // ያንን element ከገጹ ያጠፋዋል