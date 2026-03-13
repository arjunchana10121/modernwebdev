import { useState } from "react";
import "./Clinician.scss";

function Clinician() {
  const [log, setLog] = useState([]);
  const [appointmentStatus, setAppointmentStatus] = useState("Scheduled");

  const appointment = {
    id: "APT-102",
    patient: "Sarah Khan",
    vaccine: "Yellow Fever",
    time: "10:30 AM",
  };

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
    setAppointmentStatus("In Progress");
    addLog("Appointment marked as in progress.");
  }

  function markCompleted() {
    setAppointmentStatus("Completed");
    addLog("Appointment marked as completed.");
  }

  function recordVaccination() {
    addLog("Vaccination delivery recorded.");
  }

  function recordOutcomeNotes() {
    addLog("Outcome notes added.");
  }

  return (
    <div className="clinician">
      <h1>Clinician View</h1>

      <div className="appointment-card">
        <h2>Current Appointment</h2>
        <p><strong>Appointment ID:</strong> {appointment.id}</p>
        <p><strong>Patient:</strong> {appointment.patient}</p>
        <p><strong>Vaccine:</strong> {appointment.vaccine}</p>
        <p><strong>Time:</strong> {appointment.time}</p>
        <p><strong>Status:</strong> {appointmentStatus}</p>
      </div>

      <div className="actions">
        <button onClick={viewAppointments}>View Appointments</button>
        <button onClick={viewAppointmentDetails}>View Appointment Details</button>
        <button onClick={markInProgress}>Mark In Progress</button>
        <button onClick={markCompleted}>Mark Completed</button>
        <button onClick={recordVaccination}>Record Vaccination</button>
        <button onClick={recordOutcomeNotes}>Add Outcome Notes</button>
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

export default Clinician;