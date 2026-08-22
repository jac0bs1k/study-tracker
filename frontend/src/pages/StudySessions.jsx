import { useEffect, useState } from "react";
import axios from "axios";

import StudySessionForm from "./StudySessionForm";
import StudySessionTable from "./StudySessionTable";

function StudySessions() {
  const [sessions, setSessions] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("");
  const [productivityScore, setProductivityScore] = useState("");
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchSessions();
    fetchStudents();
    fetchCourses();

    const interval = setInterval(() => {
      fetchSessions();
    }, 30000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/study-sessions"
      );

      setSessions(response.data);
    } catch (error) {
      console.log(error);
      setError("Failed to load study sessions.");
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/students"
      );

      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/courses"
      );

      setCourses(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createStudySession = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/study-sessions/${editingId}`,
          {
            topic,
            duration,
            productivityScore,
            studentId,
            courseId,
          }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/study-sessions",
          {
            topic,
            duration,
            productivityScore,
            studentId,
            courseId,
          }
        );
      }

      setTopic("");
      setDuration("");
      setProductivityScore("");
      setStudentId("");
      setCourseId("");
      setEditingId(null);

      fetchSessions();
    } catch (error) {
      console.log(error);
    }
  };

  const editStudySession = (session) => {
    setEditingId(session._id);
    setTopic(session.topic);
    setDuration(session.duration);
    setProductivityScore(session.productivityScore);
    setStudentId(session.studentId?._id);
    setCourseId(session.courseId?._id);
  };

  const deleteStudySession = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this study session?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/study-sessions/${id}`
      );

      fetchSessions();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredSessions = sessions.filter((session) =>
    session.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">

      <h1 className="text-5xl font-bold text-center mb-10">
        Study Sessions
      </h1>

      <StudySessionForm
        topic={topic}
        setTopic={setTopic}
        duration={duration}
        setDuration={setDuration}
        productivityScore={productivityScore}
        setProductivityScore={setProductivityScore}
        studentId={studentId}
        setStudentId={setStudentId}
        courseId={courseId}
        setCourseId={setCourseId}
        students={students}
        courses={courses}
        editingId={editingId}
        onSubmit={createStudySession}
      />

      <div className="max-w-md mx-auto mb-6">
        <input
          type="text"
          placeholder="Search by topic..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />
      </div>

      {loading && (
        <p className="text-center text-zinc-400 mb-6">
          Loading study sessions...
        </p>
      )}

      {error && (
        <p className="text-center text-red-500 mb-6">
          {error}
        </p>
      )}

      {!loading && !error && (
        <StudySessionTable
          sessions={filteredSessions}
          onEdit={editStudySession}
          onDelete={deleteStudySession}
        />
      )}

    </div>
  );
}

export default StudySessions;