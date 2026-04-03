import { useState } from "react";
import "./Patient.scss";

function Patient() {
  const [log, setLog] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [clinics, setClinics] = useState([]);

  const apiURL = "http://localhost:5000/api";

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

  async function searchClinics() {
    const response = await fetch(`${apiURL}/clinics`);
    const result = await response.json();

    setClinics(result);
    addLog("Clinics loaded from backend.");
  }

  function viewSlots() {
    addLog("Viewing available appointment slots.");
  }

  function selectSlot(slot) {
    setSelectedSlot(slot);
    addLog(`Selected slot ${slot}`);
  }

  function bookAppointment() {
    if (!selectedSlot) {
      addLog("Please select an appointment slot first.");
      return;
    }

    addLog(`Booked appointment for ${selectedSlot}`);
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

      <div className="clinics">
        <h2>Clinics</h2>

        {clinics.length === 0 && <p>No clinics loaded yet.</p>}

        {clinics.map((clinic) => (
          <div key={clinic.ClinicID}>
            {clinic.ClinicName} - {clinic.ClinicPostcode}
          </div>
        ))}
      </div>

      <div className="slots">
        <h2>Available Appointment Slots</h2>

        <div className="slot-buttons">
          <button onClick={() => selectSlot("09:00 AM")}>09:00 AM</button>
          <button onClick={() => selectSlot("10:30 AM")}>10:30 AM</button>
          <button onClick={() => selectSlot("12:00 PM")}>12:00 PM</button>
        </div>

        {selectedSlot && (
          <p className="selected-slot">Selected Slot: {selectedSlot}</p>
        )}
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