import Patient from "./views/Patient";
import Manager from "./views/Manager";
import Clinician from "./views/Clinician";

import Header from "./layout/Header";
import Card from "./UI/Card";





function App() {
  return ( 
  <div> 
    <Header />

    <Card>
      <Manager />
    </Card>

    <Card>
      <Patient />
    </Card>

    <Card>
      <Clinician />
    </Card>
  </div>
  );
  
  
}



export default App;
