import { useState } from "react";
import "./Patient.scss";

function Patient() {
  const [log, setLog] = useState([]);

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
  }

  function registerAccount() {
    addLog("Registering patient account.");
  }

  function searchClinics() {
    addLog("Searching clinics.");
  }

  function viewAppointmentSlots() {
    addLog("Viewing available appointment slots.");
  }

  function bookAppointment() {
    addLog("Booking appointment.");
  }

  function rescheduleAppointment() {
    addLog("Rescheduling appointment.");
  }

  function cancelAppointment() {
    addLog("Cancelling appointment.");
  }

  function viewVaccinationOutcomes() {
    addLog("Viewing vaccination outcomes.");
  }

  return (
    <div className="patient">
      <h1>Patient View</h1>

      <div className="actions">
        <button onClick={registerAccount}>Register Account</button>
        <button onClick={searchClinics}>Search Clinics</button>
        <button onClick={viewAppointmentSlots}>View Slots</button>
        <button onClick={bookAppointment}>Book Appointment</button>
        <button onClick={rescheduleAppointment}>Reschedule Appointment</button>
        <button onClick={cancelAppointment}>Cancel Appointment</button>
        <button onClick={viewVaccinationOutcomes}>View Outcomes</button>
      </div>

      <div className="log">
        {log.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>
    </div>
  );
}

export default Patient;