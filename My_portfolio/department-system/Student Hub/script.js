// LOGIN SYSTEM
function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234"){
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid credentials";
    }
}

function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

if(window.location.pathname.includes("dashboard.html")){
    if(localStorage.getItem("loggedIn") !== "true"){
        window.location.href = "index.html";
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
