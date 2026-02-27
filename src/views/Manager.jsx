import { useState } from "react";
import "./Manager.scss";

function Manager() {
  const [log, setLog] = useState([]);

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
  }

  function createClinicianAccount() {
    addLog("Creating clinician account.");
  }

  function updateClinicianDetails() {
    addLog("Updating clinician details.");
  }

  function assignClinician() {
    addLog("Assigning clinician to appointment.");
  }

  function createPatientAccount() {
    addLog("Creating patient account.");
  }

  function rescheduleAppointment() {
    addLog("Rescheduling appointment.");
  }

  function cancelAppointment() {
    addLog("Cancelling appointment.");
  }

  return (
    <div className="manager">
      <h1>Manager View</h1>

      <div className="actions">
        <button onClick={createClinicianAccount}>Create Clinician</button>
        <button onClick={updateClinicianDetails}>Update Clinician</button>
        <button onClick={assignClinician}>Assign Clinician</button>
        <button onClick={createPatientAccount}>Create Patient</button>
        <button onClick={rescheduleAppointment}>Reschedule Appointment</button>
        <button onClick={cancelAppointment}>Cancel Appointment</button>
      </div>

      <div className="log">
        <h2>Activity Log</h2>
        <ul>
          {log.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Manager;