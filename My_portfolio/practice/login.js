
const rope = document.querySelector(".rope");

rope.addEventListener("click", () => {
  document.body.classList.toggle("light-on");

  rope.classList.add("pull");
  setTimeout(() => rope.classList.remove("pull"), 150);
});

function showSection(sectionId) {
    document.querySelectorAll('.tab-content').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    const clickedBtn = event.currentTarget;
    clickedBtn.classList.add('active');
    
    const indicator = document.getElementById('indicator');
    const btnOffset = clickedBtn.offsetTop; 
    indicator.style.top = btnOffset + "px"; 
}
window.onload = () => {
    const activeBtn = document.querySelector('.tab-btn.active');
    if(activeBtn) {
        document.getElementById('indicator').style.top = activeBtn.offsetTop + "px";
    }
};
function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "coderf" && pass === "1234"){
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid username or password";
    }
}
function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

if(window.location.pathname.includes("dashboard.html")){
    if(localStorage.getItem("loggedIn") !== "true"){
        window.location.href = "login.html";
    }
}


// GPA SYSTEM
let courses = [];

function addCourse(){
    let grade = parseFloat(document.getElementById("grade").value);
    let credit = parseFloat(document.getElementById("credit").value);

    courses.push({grade, credit});
    calculateGPA();
}

function calculateGPA(){
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(c => {
        totalPoints += c.grade * c.credit;
        totalCredits += c.credit;
    });

    let gpa = totalCredits ? (totalPoints / totalCredits).toFixed(2) : 0;
    document.getElementById("gpa").innerText = gpa;

    updateChart(gpa);
}

// CHART
let chart;

function updateChart(gpa){
    let ctx = document.getElementById("gpaChart").getContext("2d");

    if(chart) chart.destroy();

    chart = new Chart(ctx,{
        type:'line',
        data:{
            labels:['Semester'],
            datasets:[{
                label:'GPA',
                data:[gpa],
                borderColor:'#00c6ff'
            }]
        }
    });
}

// ASSIGNMENTS
function addTask(){
    let input = document.getElementById("taskInput");
    let list = document.getElementById("taskList");

    if(input.value !== ""){
        let li = document.createElement("li");
        li.innerText = input.value;
        list.appendChild(li);
        input.value = "";
    }
}
const text = ["I am Fekadu Fentahun","a passionate Computer Science student", "and Frontend Developer","Enter username=coderf","Enter password=1234"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){
    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type, 1000);
    } else {
        setTimeout(type, 100);
    }
})();