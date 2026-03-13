import { useState } from "react";
import "./Manager.scss";

function Manager() {
  const [log, setLog] = useState([]);
  const [clinician, setClinician] = useState("");
  const [appointment, setAppointment] = useState("");
  const [patientName, setPatientName] = useState("");

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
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

  function createPatient(e) {
    e.preventDefault();

    if (!patientName) {
      addLog("Please enter a patient name.");
      return;
    }

    addLog(`Created patient account for ${patientName}`);
    setPatientName("");
  }

  function rescheduleAppointment() {
    addLog("Rescheduling appointment.");
  }

  function cancelAppointment() {
    addLog("Cancelling appointment.");
  }

  function viewClinicianAvailability() {
    addLog("Viewing clinician availability.");
  }

  return (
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

      <form onSubmit={createPatient} className="assign-form">
        <h2>Create Patient Account</h2>

        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />

        <button type="submit">Create Patient</button>
      </form>

      <div className="actions">
        <button onClick={rescheduleAppointment}>Reschedule Appointment</button>
        <button onClick={cancelAppointment}>Cancel Appointment</button>
        <button onClick={viewClinicianAvailability}>View Clinician Availability</button>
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