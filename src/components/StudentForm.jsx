import { useState } from "react";

function StudentForm(props) {
  const [name, setName] = useState(props.student ? props.student.name : "");
  const [section, setSection] = useState(props.student ? props.student.section : "");
  const [marks, setMarks] = useState(props.student ? props.student.marks : "");
  const [grade, setGrade] = useState(props.student ? props.student.grade : "");

  function handleSubmit(event) {
    event.preventDefault();

    const newStudent = {
      name: name,
      section: section,
      marks: Number(marks),
      grade: grade
    };

    props.onSave(newStudent);
  }

  return (
    <div>
      <h2>{props.student ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter section"
          value={section}
          onChange={(event) => setSection(event.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Enter marks (0 to 100)"
          value={marks}
          onChange={(event) => setMarks(event.target.value)}
          min="0"
          max="100"
          required
        />

        <input
          type="text"
          placeholder="Enter grade"
          value={grade}
          onChange={(event) => setGrade(event.target.value)}
          required
        />

        <button type="submit">Save Student</button>
        <button type="button" onClick={props.onCancel}>Cancel</button>
      </form>
    </div>
  );
}

export default StudentForm;
