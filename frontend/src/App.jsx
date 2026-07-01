import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import InterviewSelection from "./pages/InterviewSelection";
import BehavioralInterview from "./pages/BehavioralInterview";
import CodingInterview from "./pages/CodingInterview";
import Profile from "./pages/Profile";
import Report from "./pages/Report";
import InterviewHistory from "./pages/InterviewHistory";
import Leaderboard from "./pages/Leaderboard";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/interview" element={<InterviewSelection />} />

        <Route path="/interview/behavioral" element={<BehavioralInterview />} />

        <Route path="/interview/coding" element={<CodingInterview />} />

        <Route path="/profile" element={<Profile/>} />
      
        <Route path="/report" element={<Report/>} />

        <Route path="/history" element={<InterviewHistory/>} />

        <Route path="/leaderboard" element={<Leaderboard/>} />
      </Routes>

    </BrowserRouter>

  );
}

export default App;