import { useState } from "react";
import "./Clinician.scss";

function Clinician() {
  const [log, setLog] = useState([]);

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
  }

  function viewAppointments() {
    addLog("Viewing assigned appointments.");
  }

  function viewAppointmentDetails() {
    addLog("Viewing appointment details.");
  }

  function markInProgress() {
    addLog("Marking appointment as in progress.");
  }

  function markCompleted() {
    addLog("Marking appointment as completed.");
  }

  function recordVaccination() {
    addLog("Recording vaccination delivery.");
  }

  function recordOutcomeNotes() {
    addLog("Recording outcome notes.");
  }

  return (
    <div className="clinician">
      <h1>Clinician View</h1>

      <div className="actions">
        <button onClick={viewAppointments}>View Appointments</button>
        <button onClick={viewAppointmentDetails}>View Appointment Details</button>
        <button onClick={markInProgress}>Mark In Progress</button>
        <button onClick={markCompleted}>Mark Completed</button>
        <button onClick={recordVaccination}>Record Vaccination</button>
        <button onClick={recordOutcomeNotes}>Add Outcome Notes</button>
      </div>

      <div className="log">
        {log.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>
    </div>
  );
}

export default Clinician;