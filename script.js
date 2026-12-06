
// Get HTML Elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

// Save students in Local Storage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display Students
function displayStudents(data = students) {
    studentList.innerHTML = "";

    if (data.length === 0) {
        studentList.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No students registered yet.
                </td>
            </tr>`;
        return;
    }

    data.forEach((student) => {
        const row = document.createElement("tr");

        const values = [
            student.roll,
            student.name,
            student.email,
            student.mobile,
            student.course
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.style.cssText =
            "background:#2196f3;color:white;border:none;padding:7px 10px;border-radius:4px;cursor:pointer;margin-right:5px;";

        editButton.addEventListener("click", () => {
            editStudent(student.roll);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.cssText =
            "background:#e53935;color:white;border:none;padding:7px 10px;border-radius:4px;cursor:pointer;";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.roll);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

// Register Student
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const father = document.getElementById("father").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const qualification = document.getElementById("qualification").value;
    const course = document.getElementById("course").value.trim();
    const address = document.getElementById("address").value.trim();
    const photoInput = document.getElementById("photo");

    // Validation
    if (!/^\d{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (new Date(dob) > new Date()) {
        alert("Date of birth cannot be in the future.");
        return;
    }

    const studentData = {
        roll: editIndex === -1
            ? "STU" + Date.now()
            : students[editIndex].roll,
        name,
        father,
        dob,
        gender,
        email,
        mobile,
        qualification,
        course,
        address,
        photo: editIndex === -1
            ? ""
            : students[editIndex].photo
    };

    // Save photo as Base64
    if (photoInput.files.length > 0) {
        const file = photoInput.files[0];

        if (file.size > 1024 * 1024) {
            alert("Please select a photo smaller than 1 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            studentData.photo = reader.result;
            saveStudent(studentData);
        };

        reader.readAsDataURL(file);
    } else {
        saveStudent(studentData);
    }
});

// Save or Update Student
function saveStudent(studentData) {
    if (editIndex === -1) {
        students.push(studentData);
        alert("Student registered successfully!");
    } else {
        students[editIndex] = studentData;
        alert("Student details updated successfully!");
        editIndex = -1;
    }

    saveStudents();
    displayStudents();
    studentForm.reset();

    document.querySelector(".submit-btn").textContent =
        "Register Student";
}

// Edit Student
function editStudent(roll) {
    editIndex = students.findIndex(student => student.roll === roll);

    if (editIndex === -1) return;

    const student = students[editIndex];

    document.getElementById("name").value = student.name;
    document.getElementById("father").value = student.father;
    document.getElementById("dob").value = student.dob;
    document.getElementById("gender").value = student.gender;
    document.getElementById("email").value = student.email;
    document.getElementById("mobile").value = student.mobile;
    document.getElementById("qualification").value =
        student.qualification;
    document.getElementById("course").value = student.course;
    document.getElementById("address").value = student.address;

    document.querySelector(".submit-btn").textContent =
        "Update Student";

    document.getElementById("registration").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete Student
function deleteStudent(roll) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
        students = students.filter(student => student.roll !== roll);

        saveStudents();
        displayStudents();

        alert("Student deleted successfully!");
    }
}

// Search Student
searchInput.addEventListener("input", function() {
    const searchText = this.value.toLowerCase().trim();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.roll.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

// Reset Form
studentForm.addEventListener("reset", function() {
    editIndex = -1;

    document.querySelector(".submit-btn").textContent =
        "Register Student";
});

// Initial Display
displayStudents();
