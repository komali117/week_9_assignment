import { useState } from "react";
import API from "../services/api";

function PatientForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    disease: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.age || !form.gender || !form.disease) {
      alert("All fields are required");
      return;
    }

    try {
      await API.post("/patients", form);
      alert("Patient added");
      setForm({ name: "", age: "", gender: "", disease: "" });
      refresh();
    } catch {
      alert("Error adding patient");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Patient</h3>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />

      <select
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input
        placeholder="Disease"
        value={form.disease}
        onChange={(e) => setForm({ ...form, disease: e.target.value })}
      />

      <button>Add</button>
    </form>
  );
}

export default PatientForm;
