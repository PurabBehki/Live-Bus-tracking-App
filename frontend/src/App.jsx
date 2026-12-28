import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./global.css";
import LoginSignup from "./pages/login_signup";
import Passenger from "./pages/passenger";
import About from "./components/about";
import BookTicket from "./components/bookTicket";
import BusTickets from "./components/BusTickets";
import FleetMonitoring from "./components/FleetMonitoring";
import Profile from "./components/profile";
import Driver from "./components/driver";
import RoleRoute from "./components/RoleRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginSignup/>} />
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/driver" element={<RoleRoute role="driver"><Driver /></RoleRoute>} />
        <Route path="/passenger" element={<RoleRoute role="passenger"><Passenger /></RoleRoute>} />
        <Route path="/bookTickets" element={<RoleRoute role="passenger"><BusTickets /></RoleRoute>} />
        <Route path="/book/:id" element={<RoleRoute role="passenger"><BookTicket /></RoleRoute>} />
        <Route path="/fleet" element={<RoleRoute role="passenger"><FleetMonitoring /></RoleRoute>} />
        <Route path="/tracking/:id" element={<RoleRoute role="passenger"><FleetMonitoring /></RoleRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;