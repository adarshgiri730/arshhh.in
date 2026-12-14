let subjects = JSON.parse(
    localStorage.getItem("subjects")
) || [];


function saveData() {
    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );
}


function showAddForm() {
    document.getElementById("subjectModal").style.display = "flex";
}


function closeForm() {
    document.getElementById("subjectModal").style.display = "none";
}


function addSubject() {

    let name = document.getElementById("subjectName").value.trim();

    if (name === "") {
        alert("Please enter subject name!");
        return;
    }

    subjects.push({
        name: name,
        total: 0,
        present: 0
    });

    document.getElementById("subjectName").value = "";

    closeForm();
    saveData();
    renderSubjects();
}


function markAttendance(index, status) {

    subjects[index].total++;

    if (status === "present") {
        subjects[index].present++;
    }

    saveData();
    renderSubjects();
}


function deleteSubject(index) {

    if (confirm("Delete this subject?")) {
        subjects.splice(index, 1);

        saveData();
        renderSubjects();
    }
}


function renderSubjects() {

    let container = document.getElementById("subjectList");

    container.innerHTML = "";

    let totalClasses = 0;
    let totalPresent = 0;

    subjects.forEach((subject, index) => {

        let percentage = subject.total === 0
            ? 0
            : (subject.present / subject.total) * 100;

        totalClasses += subject.total;
        totalPresent += subject.present;

        let status = percentage >= 75
            ? "Safe"
            : "Below 75%";

        container.innerHTML += `

            <div class="subject-card">

                <h3>${escapeHTML(subject.name)}</h3>

                <p>Attendance: ${percentage.toFixed(1)}%</p>

                <div class="progress">

                    <div class="progress-bar"
                    style="width: ${percentage}%">
                    </div>

                </div>

                <p>Present: ${subject.present}</p>

                <p>Total Classes: ${subject.total}</p>

                <p>Status: ${status}</p>

                <button class="present-btn"
                onclick="markAttendance(${index}, 'present')">
                    Present
                </button>

                <button class="absent-btn"
                onclick="markAttendance(${index}, 'absent')">
                    Absent
                </button>

                <br>

                <button class="delete-btn"
                onclick="deleteSubject(${index})">
                    Delete Subject
                </button>

            </div>

        `;

    });


    let overall = totalClasses === 0
        ? 0
        : (totalPresent / totalClasses) * 100;

    document.getElementById("totalSubjects").innerText =
        subjects.length;

    document.getElementById("totalClasses").innerText =
        totalClasses;

    document.getElementById("overallAttendance").innerText =
        overall.toFixed(1) + "%";

    document.getElementById("status").innerText =
        totalClasses === 0 ? "--" :
        overall >= 75 ? "Safe" : "Warning";

}


function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


renderSubjects();