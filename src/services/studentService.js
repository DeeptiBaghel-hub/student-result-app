const URL = "http://localhost:3001/students";

// Get all students from JSON Server
export function getStudents() {
  return fetch(URL).then((response) => {
    if (!response.ok) throw new Error("Could not load students");
    return response.json();
  });
}

// Add one student
export function addStudent(student) {
  return fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  }).then((response) => {
    if (!response.ok) throw new Error("Could not add student");
    return response.json();
  });
}

// Update one student
export function updateStudent(id, student) {
  return fetch(URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  }).then((response) => {
    if (!response.ok) throw new Error("Could not update student");
    return response.json();
  });
}

// Delete one student
export function deleteStudent(id) {
  return fetch(URL + "/" + id, { method: "DELETE" }).then((response) => {
    if (!response.ok) throw new Error("Could not delete student");
    return true;
  });
}
