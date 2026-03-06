import { useState } from "react";
import "./Patient.scss";

function Patient() {
  const [log, setLog] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function addLog(message) {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${message}`, ...prev]);
  }

  function registerAccount(e) {
    e.preventDefault();

    if (!name || !email) {
      addLog("Please fill in all fields.");
      return;
    }

    addLog(`Patient account created for ${name}`);
    setName("");
    setEmail("");
  }

  function searchClinics() {
    addLog("Searching for clinics.");
  }

  function viewSlots() {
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

  function viewOutcomes() {
    addLog("Viewing vaccination outcomes.");
  }

  return (
    <div className="patient">
      <h1>Patient View</h1>

      <form onSubmit={registerAccount} className="register-form">
        <h2>Register Account</h2>

        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Create Account</button>
      </form>

      <div className="actions">
        <button onClick={searchClinics}>Search Clinics</button>
        <button onClick={viewSlots}>View Slots</button>
        <button onClick={bookAppointment}>Book Appointment</button>
        <button onClick={rescheduleAppointment}>Reschedule Appointment</button>
        <button onClick={cancelAppointment}>Cancel Appointment</button>
        <button onClick={viewOutcomes}>View Outcomes</button>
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

export default Patient;