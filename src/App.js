import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import ListEmployee from "./Components/ListEmployee";
import CreateOrUpdateEmployee from "./Components/CreateOrUpdateEmployee";
import ViewEmployee from "./Components/ViewEmployee";
import HeaderComponent from "./Components/HeaderComponent";

function App() {

  return (
    <div>
      <Router>

        <HeaderComponent />

        <div className="container">
          <Routes>
            <Route path="/" element={<ListEmployee />} />
            <Route path="/add-employee/:id" element={<CreateOrUpdateEmployee />} />
            <Route path="/view-employee/:id" element={<ViewEmployee />} />
          </Routes>
        </div>

      </Router>
    </div>
  );
}

export default App;
