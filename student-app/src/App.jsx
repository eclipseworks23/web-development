import { useState } from "react";
import StudentForm from "./StudentForm.jsx";
import StudentList from "./StudentList.jsx";

// Sample records shown when the app opens
const sampleStudents = [
  { id: 1, name: "Asha Patil", age: 20, course: "Information Technology" },
  { id: 2, name: "Rohan Shah", age: 21, course: "Computer Engineering" }
];

export default function App() {
  const [students, setStudents] = useState(sampleStudents);

  function addStudent(student) {
    setStudents([...students, { id: Date.now(), ...student }]);
  }

  function deleteStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
  }

  return (
    <main>
      <h1>Student App</h1>
      <StudentForm onAdd={addStudent} />
      <StudentList students={students} onDelete={deleteStudent} />
    </main>
  );
}
