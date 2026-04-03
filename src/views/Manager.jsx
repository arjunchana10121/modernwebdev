import { useState } from "react";
import "./Manager.scss";

function Manager() {
  const [log, setLog] = useState([]);
  const [clinicianName, setClinicianName] = useState("");
  const [clinicianEmail, setClinicianEmail] = useState("");
  const [clinicians, setClinicians] = useState([]);

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
  }

  function createClinician(e) {
    e.preventDefault();

    if (!clinicianName || !clinicianEmail) {
      addLog("Please fill all clinician fields.");
      return;
    }

    if (!clinicianEmail.includes("@")) {
      addLog("Invalid email address.");
      return;
    }

    const newClinician = {
      name: clinicianName,
      email: clinicianEmail,
    };

    setClinicians((prev) => [...prev, newClinician]);

    addLog(`Created clinician account for ${clinicianName}`);

    setClinicianName("");
    setClinicianEmail("");
  }

  return (
    <div className="manager">
      <h1>Manager View</h1>

      <form onSubmit={createClinician} className="assign-form">
        <h2>Create Clinician Account</h2>

        <input
          type="text"
          placeholder="Clinician Name"
          value={clinicianName}
          onChange={(e) => setClinicianName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Clinician Email"
          value={clinicianEmail}
          onChange={(e) => setClinicianEmail(e.target.value)}
        />

        <button type="submit">Create Clinician</button>
      </form>

      <div className="clinician-list">
        <h2>Clinicians</h2>

        {clinicians.length === 0 && <p>No clinicians created yet.</p>}

        {clinicians.map((c, i) => (
          <div key={i} className="clinician-item">
            {c.name} - {c.email}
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
















