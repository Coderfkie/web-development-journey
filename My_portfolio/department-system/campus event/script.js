const events = [
    {
        title: "Tech Innovation Seminar",
        date: "2026-03-15",
        desc: "Learn about latest AI technologies."
    },
    {
        title: "Programming Contest",
        date: "2026-03-20",
        desc: "Compete with fellow students."
    }
];

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username && password) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        renderEvents();
    } else {
        alert("Please enter login details");
    }
}

function logout() {
    document.getElementById("loginPage").style.display = "block";
    document.getElementById("dashboard").style.display = "none";
}

function renderEvents() {
    const container = document.getElementById("eventContainer");
    container.innerHTML = "";

    events.forEach((event, index) => {
        container.innerHTML += `
            <div class="event-card">
                <h3>${event.title}</h3>
                <p><strong>Date:</strong> ${event.date}</p>
                <p>${event.desc}</p>
                <button onclick="register(${index})">Register</button>
            </div>
        `;
    });
}

function addEvent() {
    const title = document.getElementById("eventTitle").value;
    const date = document.getElementById("eventDate").value;
    const desc = document.getElementById("eventDesc").value;

    if (title && date && desc) {
        events.push({ title, date, desc });
        renderEvents();
        alert("Event added successfully");
    } else {
        alert("Please fill all fields");
    }
}

function register(index) {
    alert("Successfully registered for " + events[index].title);
}
