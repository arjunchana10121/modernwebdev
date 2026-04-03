import { useState, useEffect } from "react";
import "./Manager.scss";

function Manager() {
  const [log, setLog] = useState([]);
  const [clinicianFirstName, setClinicianFirstName] = useState("");
  const [clinicianLastName, setClinicianLastName] = useState("");
  const [clinicId, setClinicId] = useState("");
  const [clinicians, setClinicians] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const apiURL = "http://localhost:5000/api";

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
  }

  async function fetchClinicians() {
    const response = await fetch(`${apiURL}/staff`);
    const result = await response.json();
    setClinicians(result);
  }

  useEffect(() => {
    fetchClinicians();
  }, []);

  async function createClinician(e) {
    e.preventDefault();

    if (!clinicianFirstName || !clinicianLastName || !clinicId) {
      addLog("Please fill all clinician fields.");
      return;
    }

    const response = await fetch(`${apiURL}/staff`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstname: clinicianFirstName,
        lastname: clinicianLastName,
        clinicId: Number(clinicId),
      }),
    });

    const result = await response.json();
    console.log(result);

    addLog(`Created clinician ${clinicianFirstName} ${clinicianLastName}`);
    fetchClinicians();
    clearForm();
  }

  async function updateClinician(e) {
    e.preventDefault();

    if (!clinicianFirstName || !clinicianLastName || !clinicId || !editingId) {
      addLog("Please fill all clinician fields.");
      return;
    }

    const response = await fetch(`${apiURL}/staff/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstname: clinicianFirstName,
        lastname: clinicianLastName,
        clinicId: Number(clinicId),
      }),
    });

    const result = await response.json();
    console.log(result);

    addLog(`Updated clinician ${clinicianFirstName} ${clinicianLastName}`);
    fetchClinicians();
    clearForm();
  }

  async function deleteClinician(id, firstname, lastname) {
    const response = await fetch(`${apiURL}/staff/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    console.log(result);

    addLog(`Deleted clinician ${firstname} ${lastname}`);
    fetchClinicians();
  }

  function startEditClinician(clinician) {
    setEditingId(clinician.StaffID);
    setClinicianFirstName(clinician.StaffFirstname);
    setClinicianLastName(clinician.StaffLastname);
    setClinicId(clinician.StaffClinicID);
    addLog(`Editing clinician ${clinician.StaffFirstname} ${clinician.StaffLastname}`);
  }

  function clearForm() {
    setEditingId(null);
    setClinicianFirstName("");
    setClinicianLastName("");
    setClinicId("");
  }

  return (
    <div className="manager">
      <h1>Manager Dashboard</h1>

      <form
        onSubmit={editingId ? updateClinician : createClinician}
        className="assign-form"
      >
        <h2>{editingId ? "Update Clinician" : "Create Clinician Account"}</h2>

        <input
          type="text"
          placeholder="First Name"
          value={clinicianFirstName}
          onChange={(e) => setClinicianFirstName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Last Name"
          value={clinicianLastName}
          onChange={(e) => setClinicianLastName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Clinic ID"
          value={clinicId}
          onChange={(e) => setClinicId(e.target.value)}
        />

        <div className="form-buttons">
          <button type="submit">
            {editingId ? "Update Clinician" : "Create Clinician"}
          </button>

          {editingId && (
            <button type="button" onClick={clearForm} className="cancel-button">
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="clinician-list">
        <h2>Clinicians ({clinicians.length})</h2>

        {clinicians.length === 0 && <p>No clinicians found.</p>}

        {clinicians.map((c) => (
          <div key={c.StaffID} className="clinician-item">
            <span>
              {c.StaffFirstname} {c.StaffLastname} - Clinic {c.StaffClinicID}
            </span>

            <div className="clinician-actions">
              <button onClick={() => startEditClinician(c)}>Edit</button>
              <button
                onClick={() =>
                  deleteClinician(c.StaffID, c.StaffFirstname, c.StaffLastname)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="log">
        <h2>Activity Log</h2>
        {log.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>
    </div>
  );
}

export default Manager;















