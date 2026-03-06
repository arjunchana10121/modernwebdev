import { useState } from "react";
import "./Manager.scss";

function Manager() {
  const [log, setLog] = useState([]);
  const [ clinician, setClinician] = useState("");
  const [ appointment, setAppointment] = useState("");

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${message}`, ...prev]);
  }

  function assignClinician(e) {
  e.preventDefault();

  if (!clinician || !appointment) {
    addLog("Please fill all fields before assigning.");
    return;
  }

  addLog(`Assigned clinician ${clinician} to appointment ${appointment}`);
  setClinician("");
  setAppointment("");
}

  rreturn (
  <div className="manager">
    <h1>Manager View</h1>

    <form onSubmit={assignClinician} className="assign-form">
      <h2>Assign Clinician</h2>

      <input
        type="text"
        placeholder="Clinician Name"
        value={clinician}
        onChange={(e) => setClinician(e.target.value)}
      />

      <input
        type="text"
        placeholder="Appointment ID"
        value={appointment}
        onChange={(e) => setAppointment(e.target.value)}
      />

      <button type="submit">Assign Clinician</button>
    </form>

    <div className="log">
      <h2>Activity Log</h2>
      {logs.map((msg, i) => (
        <div key={i}>{msg}</div>
      ))}
    </div>
  </div>
);

}

export default Manager;