import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-500 mb-4">
            Study Tracker
          </h1>

          <p className="text-zinc-400 text-lg">
            Manage students, courses, and study sessions
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link
            to="/students"
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-800 transition"
          >
            <h2 className="text-2xl font-semibold mb-3">
              Students
            </h2>

            <p className="text-zinc-400">
              View, add, update, and delete students.
            </p>
          </Link>

          <Link
            to="/courses"
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-800 transition"
          >
            <h2 className="text-2xl font-semibold mb-3">
              Courses
            </h2>

            <p className="text-zinc-400">
              Manage courses in the study tracker.
            </p>
          </Link>

          <Link
            to="/study-sessions"
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-800 transition"
          >
            <h2 className="text-2xl font-semibold mb-3">
              Study Sessions
            </h2>

            <p className="text-zinc-400">
              Track study time and productivity.
            </p>
          </Link>

        </div>

        {/* Information Section */}
        <div className="mt-12 bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-4">
            Study Tracker Dashboard
          </h2>

          <p className="text-zinc-400">
            Use the sections above to manage students and courses,
            create study sessions, and track productivity.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Home;