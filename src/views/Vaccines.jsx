
import "./Vaccines.scss";

function Vaccines() {
  const vaccines = [
    { id: 1, name: "Hepatitis A", cost: "£65.00" },
    { id: 2, name: "Typhoid", cost: "£35.00" },
    { id: 3, name: "Tetanus / Diphtheria / Polio", cost: "£45.00" },
    { id: 4, name: "Hepatitis B", cost: "£60.00" },
    { id: 5, name: "Rabies", cost: "£95.00" },
    { id: 6, name: "Influenza", cost: "£18.00" },
    { id: 7, name: "Covid-19", cost: "£10.00" },
    { id: 8, name: "MMR", cost: "£40.00" },
    { id: 9, name: "Yellow Fever", cost: "£85.00" },
  ];

  return (
    <div className="vaccines">
      <h1>Vaccines View</h1>
      <p className="subtitle">Available travel vaccinations and prices.</p>

      <div className="vaccine-grid">
        {vaccines.map((vaccine) => (
          <div key={vaccine.id} className="vaccine-card">
            <h2>{vaccine.name}</h2>
            <p className="price">{vaccine.cost}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vaccines;