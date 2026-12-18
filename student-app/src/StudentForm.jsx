import { useState } from "react";

const emptyForm = { name: "", age: "", course: "" };

export default function StudentForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    const name = form.name.trim();
    const course = form.course.trim();
    const age = Number(form.age);

    if (!name || !course || !form.age) {
      setError("Please fill in name, age and course.");
      return;
    }
    if (!Number.isInteger(age) || age < 1 || age > 100) {
      setError("Age must be a whole number from 1 to 100.");
      return;
    }

    onAdd({ name, age, course });
    setForm(emptyForm);
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add a student</h2>
      <div className="fields">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Age
          <input name="age" type="number" value={form.age} onChange={handleChange} />
        </label>
        <label>
          Course
          <input name="course" value={form.course} onChange={handleChange} />
        </label>
        <button type="submit">Add student</button>
      </div>
      <p className="error" role="alert">{error}</p>
    </form>
  );
}
