import React, { useState, useEffect } from "react";
import { addStudent, updateStudent } from "./api";

function AddStudent({ selected, refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.id) {
      updateStudent(form.id, form).then(refresh);
    } else {
      addStudent(form).then(refresh);
    }

    setForm({ name: "", email: "", course: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add / Update Student</h2>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <input
        name="course"
        value={form.course}
        onChange={handleChange}
        placeholder="Course"
      />

      <button type="submit">Save</button>
    </form>
  );
}

export default AddStudent;