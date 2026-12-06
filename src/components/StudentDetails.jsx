function StudentDetails(props) {
  return (
    <div>
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {props.student.name}</p>
      <p><strong>Section:</strong> {props.student.section}</p>
      <p><strong>Marks:</strong> {props.student.marks}</p>
      <p><strong>Grade:</strong> {props.student.grade}</p>
      <button onClick={props.onBack}>Back</button>
    </div>
  );
}

export default StudentDetails;
