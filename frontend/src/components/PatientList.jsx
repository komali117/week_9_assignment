import API from "../services/api";

function PatientList({ patients, refresh }) {
  const role = localStorage.getItem("role");

  const handleDelete = async (id) => {
    if (!window.confirm("Delete patient?")) return;
    await API.delete(`/patients/${id}`);
    refresh();
  };

  return (
    <div>
      <h3>Patient List</h3>

      {patients.map((p) => (
        <div key={p._id}>
          {p.name} | {p.age} | {p.gender} | {p.disease}

          {role === "admin" && (
            <button onClick={() => handleDelete(p._id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default PatientList;
