import { useState } from "react";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState(null);
  const [page, setPage] = useState("list");

  // Read: get students only when the button is clicked
  function loadStudents() {
    getStudents()
      .then((data) => setStudents(data))
      .catch((error) => alert(error.message));
  }

  function openAddForm() {
    setStudent(null);
    setPage("form");
  }

  function openEditForm(selectedStudent) {
    setStudent(selectedStudent);
    setPage("form");
  }

  // Create or Update
  function saveStudent(formStudent) {
    if (student) {
      updateStudent(student.id, formStudent)
        .then(() => {
          alert("Student updated. Click Load Students to refresh the list.");
          setStudent(null);
          setPage("list");
        })
        .catch((error) => alert(error.message));
    } else {
      addStudent(formStudent)
        .then(() => {
          alert("Student added. Click Load Students to see the new student.");
          setPage("list");
        })
        .catch((error) => alert(error.message));
    }
  }

  // Delete
  function removeStudent(id) {
    const answer = window.confirm("Are you sure you want to delete this student?");
    if (answer) {
      deleteStudent(id)
        .then(() => alert("Student deleted. Click Load Students to refresh the list."))
        .catch((error) => alert(error.message));
    }
  }

  function openDetails(selectedStudent) {
    setStudent(selectedStudent);
    setPage("details");
  }

  function goBack() {
    setStudent(null);
    setPage("list");
  }

  return (
    <div className="app">
      <h1>Student Result Management System</h1>

      {page === "list" && (
        <StudentList
          students={students}
          onLoad={loadStudents}
          onAdd={openAddForm}
          onEdit={openEditForm}
          onDelete={removeStudent}
          onView={openDetails}
        />
      )}

      {page === "form" && (
        <StudentForm
          student={student}
          onSave={saveStudent}
          onCancel={goBack}
        />
      )}

      {page === "details" && student && (
        <StudentDetails student={student} onBack={goBack} />
      )}
    </div>
  );
}

export default App;
