import { useState } from "react";
import Patient from "./views/Patient";
import Manager from "./views/Manager";
import Clinician from "./views/Clinician";
import Header from "./layout/Header";
import Card from "./UI/Card";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("manager");

  function renderActiveView() {
    if (activeTab === "manager") {
      return <Manager />;
    }

    if (activeTab === "patient") {
      return <Patient />;
    }

    if (activeTab === "clinician") {
      return <Clinician />;
    }
  }

  return (
    <div>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="app-shell">
        <Card>{renderActiveView()}</Card>
      </div>
    </div>
  );
}

export default App;