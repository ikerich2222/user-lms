const dashboard = document.getElementById("dashboardPage");
const form = document.getElementById("formPage");

const studentBody = document.getElementById("studentTableBody");

const addStudentBtn = document.getElementById("addStudentBtn");
const cancelBtn = document.getElementById("cancelBtn");

const studentForm = document.getElementById("studentForm");

addStudentBtn.addEventListener("click", () => {
  //explain this lines of code to me

  dashboard.classList.remove("active");
  form.classList.add("active");
});

cancelBtn.addEventListener("click", (e) => {
  form.classList.remove("active");
  dashboard.classList.add("active");
});

// const example = [
//     {name: '', email: '', phone: ''},
//     {name: '', email: '', phone: ''},
//     {name: '', email: '', phone: ''},
//     {name: '', email: '', phone: ''},
//     {name: '', email: '', phone: ''},
//     {name: '', email: '', phone: ''},
// ]

const localStudents = localStorage.getItem("students");

const students = JSON.parse(localStudents || "[]");

for (const student of students) {
  renderStudent(student);
}

studentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const name = formData.get("fullname");
  const email = formData.get("email");
  const phone = formData.get("phone");

  if (!name || !email || !phone) return;

  const student = {
    id: new Date().getTime(),
    name,
    email,
    phone,
  };

  renderStudent(student);
  saveStudent(student);

  e.target.reset();
  form.classList.remove("active");
  dashboard.classList.add("active");
});

function saveStudent(student) {
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));
}

function renderStudent(student) {
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td style='display:none' id='${student.id}'>${student.id}</td>
    <td>${student.name}</td>
    <td>${student.email}</td>
    <td>${student.phone}</td>
    <td>
        <button onclick='editStudent(${student.id})' class='edit-btn'>Edit</button>
        <button onclick='deleteStudent(${student.id})'  class='delete-btn'>Delete</button>
    </td>
    `;

  studentBody.appendChild(tr);
}

function deleteStudent(id) {
  // console.log(id);
}

function editStudent(id) {
  // console.log(id);
}
