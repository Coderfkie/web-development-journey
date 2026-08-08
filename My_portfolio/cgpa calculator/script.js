function createCourseInputs() {
    let num = document.getElementById('numCourses').value;
    let container = document.getElementById('courseInputs');
    container.innerHTML = '';
    for (let i = 1; i <= num; i++) {
        container.innerHTML += `
        <div class="course-input">
            <label>Course ${i} Name:</label>
            <input type="text" id="courseName${i}" placeholder="Course Name">
            <label>Score (0-100):</label>
            <input type="number" id="score${i}" min="0" max="100">
            <label>Credits:</label>
            <input type="number" id="credit${i}" min="1">
        </div>`;
    }
}

function calculateGPA() {
    let num = document.getElementById('numCourses').value;
    let totalQualityPoints = 0;
    let totalCredits = 0;
    let results = '';

    function getGrade(score) {
        if (score >= 90) return {grade: "A+", points: 4.0};
        if (score >= 85) return {grade: "A", points: 4.0};
        if (score >= 80) return {grade: "A-", points: 3.75};
        if (score >= 75) return {grade: "B+", points: 3.5};
        if (score >= 70) return {grade: "B", points: 3};
        if (score >= 65) return {grade: "B-", points: 2.75};
        if (score >= 60) return {grade: "C+", points: 2.5};
        if (score >= 50) return {grade: "C", points: 2};
        if (score >= 45) return {grade: "C-", points: 1.75};
        if (score >= 40) return {grade: "D", points: 1};
        return {grade: "F", points: 0};
    }

    for (let i = 1; i <= num; i++) {
        let name = document.getElementById(`courseName${i}`).value;
        let score = parseFloat(document.getElementById(`score${i}`).value);
        let credit = parseInt(document.getElementById(`credit${i}`).value);

        let gradeInfo = getGrade(score);
        totalQualityPoints += gradeInfo.points * credit;
        totalCredits += credit;

        results += `Course: ${name} | Score: ${score} | Grade: ${gradeInfo.grade} <br>`;
    }

    let gpa = totalQualityPoints / totalCredits;
    let prevCGPA = parseFloat(document.getElementById('prevCGPA').value);
    let prevCredits = parseInt(document.getElementById('prevCredits').value);
    let cgpa = ((prevCGPA * prevCredits) + (gpa * totalCredits)) / (prevCredits + totalCredits);

    results += `<br>Total Credits: ${totalCredits}<br>`;
    results += `Semester GPA: ${gpa.toFixed(2)}<br>`;
    results += `Final CGPA: ${cgpa.toFixed(2)}<br>`;

    document.getElementById('results').innerHTML = results;
}
