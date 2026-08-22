import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import StudySessions from "./pages/StudySessions";

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-zinc-900 border-b border-zinc-800 px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">

          <Link
            to="/"
            className="text-xl font-bold text-blue-500 hover:text-blue-400"
          >
            Study Tracker
          </Link>

          <div className="flex gap-6">
            <Link
              to="/"
              className="text-zinc-300 hover:text-blue-400 transition"
            >
              Home
            </Link>

            <Link
              to="/students"
              className="text-zinc-300 hover:text-blue-400 transition"
            >
              Students
            </Link>

            <Link
              to="/courses"
              className="text-zinc-300 hover:text-blue-400 transition"
            >
              Courses
            </Link>

            <Link
              to="/study-sessions"
              className="text-zinc-300 hover:text-blue-400 transition"
            >
              Study Sessions
            </Link>
          </div>

        </div>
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