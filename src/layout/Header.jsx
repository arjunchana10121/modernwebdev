import "./Header.scss";

function Header({ activeTab, setActiveTab }) {
  return (
    <header className="header">
      <div className="header-top">
        <span className="portal-label">
          {activeTab === "manager" && "Manager Portal"}
          {activeTab === "patient" && "Patient Portal"}
          {activeTab === "clinician" && "Clinician Portal"}
        </span>

        <h1>Traveljabs Clinic Portal</h1>

        <button className="exit-button">
          {activeTab === "manager" && "Exit Manager"}
          {activeTab === "patient" && "Exit Patient"}
          {activeTab === "clinician" && "Exit Clinician"}
        </button>
      </div>

      <nav className="nav-tabs">
        <button
          className={activeTab === "manager" ? "active" : ""}
          onClick={() => setActiveTab("manager")}
        >
          Dashboard
        </button>

        <button
          className={activeTab === "clinician" ? "active" : ""}
          onClick={() => setActiveTab("clinician")}
        >
          Clinicians
        </button>

        <button
          className={activeTab === "patient" ? "active" : ""}
          onClick={() => setActiveTab("patient")}
        >
          Patients
        </button>

        <button>Vaccines</button>
      </nav>
    </header>
  );
}

export default Header;