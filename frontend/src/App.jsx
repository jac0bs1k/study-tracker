import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import StudySessions from "./pages/StudySessions";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/study-sessions">Study Sessions</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/study-sessions" element={<StudySessions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;