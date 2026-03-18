let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();

    // Validation
    if (!name || !id || !email || !contact) {
        alert("All fields are required");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Name must contain only letters");
        return;
    }

    if (!/^\d+$/.test(id)) {
        alert("ID must be numbers only");
        return;
    }

    if (!/^\d{10,}$/.test(contact)) {
        alert("Contact must be at least 10 digits");
        return;
    }

    const student = { name, id, email, contact };
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
    form.reset();
});

function displayStudents() {
    studentList.innerHTML = "";

    // ✅ Show message if no data
    if (students.length === 0) {
        studentList.innerHTML = `
            <tr>
                <td colspan="5">No students registered</td>
            </tr>
        `;
    } else {
        let rows = "";

        students.forEach((student, index) => {
            rows += `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.id}</td>
                    <td>${student.email}</td>
                    <td>${student.contact}</td>
                    <td>
                        <button onclick="editStudent(${index})">Edit</button>
                        <button onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `;
        });

        studentList.innerHTML = rows;
    }

    // ✅ Dynamic Vertical Scrollbar (Assignment Requirement)
    const tableContainer = document.querySelector(".table-container");

    if (students.length > 5) {
        tableContainer.style.overflowY = "scroll";
    } else {
        tableContainer.style.overflowY = "hidden";
    }
}
 


function editStudent(index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("studentId").value = student.id;
    document.getElementById("email").value = student.email;
    document.getElementById("contact").value = student.contact;

    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

// Load data on page load
displayStudents();