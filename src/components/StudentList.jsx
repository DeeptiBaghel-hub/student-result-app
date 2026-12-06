function StudentList(props) {
  return (
    <div>
      <h2>Student List</h2>

      <button onClick={props.onLoad}>Load Students</button>
      <button onClick={props.onAdd}>Add Student</button>

      {props.students.length === 0 ? (
        <p className="message">No students loaded. Click "Load Students".</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {props.students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>{student.grade}</td>
                <td>
                  <button onClick={() => props.onEdit(student)}>Edit</button>
                  <button onClick={() => props.onDelete(student.id)}>Delete</button>
                  <button onClick={() => props.onView(student)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
