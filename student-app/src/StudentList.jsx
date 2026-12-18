export default function StudentList({ students, onDelete }) {
  return (
    <section>
      <h2>Students ({students.length})</h2>
      {students.length === 0 ? (
        <p>No students yet. Add one using the form.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    type="button"
                    className="delete"
                    aria-label={"Delete " + student.name}
                    onClick={() => onDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
