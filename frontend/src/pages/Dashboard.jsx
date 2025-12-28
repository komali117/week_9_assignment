import { useEffect, useState } from "react";
import API from "../services/api";
import PatientForm from "../components/PatientForm";
import PatientList from "../components/PatientList";

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const role = localStorage.getItem("role");

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients");
      setPatients(res.data);
    } catch (error) {
      alert("Failed to load patients");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div>
      {/* LOGOUT BUTTON */}
      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
        style={{ marginBottom: "15px" }}
      >
        Logout
      </button>

      <h2>Dashboard ({role})</h2>

      <PatientForm refresh={fetchPatients} />
      <PatientList patients={patients} refresh={fetchPatients} />
    </div>
  );
}

export default Dashboard;
