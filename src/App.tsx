import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import LegacyProjects from "./pages/LegacyProjects/LegacyProjects";
import NewProjects from "./pages/NewProjects/NewProjects";

function App() {
   return (
      <Router>
         <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/legacy-projects" element={<LegacyProjects />}></Route>
            <Route path="/new-projects" element={<NewProjects />}></Route>
         </Routes>
      </Router>
   );
}

export default App;
