
let greeting = document.querySelector("#greeting");
let changeBtn=document.querySelector("#changeBtn");


changeBtn.addEventListener("click",  function()
{
    greeting.textContent="hello, web developer";
});


let colorBtn = document.querySelector("#colorBtn");

colorBtn.addEventListener("click",function(){
    greeting.style.color="red";
    greeting.style.fontSize="50px";
});
let count = 0;
let countDisplay = document.querySelector("#count");
let increaseBtn = document.querySelector("#increaseBtn");

increaseBtn.addEventListener("click",function(){

    countDisplay.textContent=count++;
});