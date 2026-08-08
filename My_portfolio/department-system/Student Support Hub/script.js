const materials = [
    { title: "Data Structures Notes", desc: "Complete PDF notes for DS course." },
    { title: "Database Past Exams", desc: "Previous 5 years exam papers." }
];

const jobs = [
    { title: "Frontend Intern - Addis", desc: "3-month internship for CS students." },
    { title: "IT Support Part-Time", desc: "Work weekends, flexible hours." }
];

const housing = [
    { title: "Condominium Room - Near Campus", desc: "Shared with 2 students." },
    { title: "Female Roommate Needed", desc: "Safe area, 10 min from university." }
];

const scholarships = [
    { title: "MasterCard Foundation Scholarship", desc: "Full scholarship opportunity." },
    { title: "Local Research Grant", desc: "Funding for final year projects." }
];

function renderCards(data, elementId) {
    const container = document.getElementById(elementId);
    container.innerHTML = "";

    data.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
                <button>View Details</button>
            </div>
        `;
    });
}

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active");
    });
    document.getElementById(sectionId).classList.add("active");
}

renderCards(materials, "materialsList");
renderCards(jobs, "jobsList");
renderCards(housing, "housingList");
renderCards(scholarships, "scholarshipsList");
