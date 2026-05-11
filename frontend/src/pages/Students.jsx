import { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studyLevel, setStudyLevel] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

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

  const createStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/students", {
        name,
        email,
        studyLevel,
      });

      setName("");
      setEmail("");
      setStudyLevel("");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/students/${id}`
      );

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <h1 className="text-5xl font-bold text-center mb-10">
        Students
      </h1>

      <form
        onSubmit={createStudent}
        className="max-w-md mx-auto bg-zinc-900 p-6 rounded-2xl space-y-4"
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />

        <input
          type="text"
          placeholder="Study Level"
          value={studyLevel}
          onChange={(e) => setStudyLevel(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
        >
          Add Student
        </button>
      </form>

      <div className="mt-10">
        {students.map((student) => (
          <div
            key={student._id}
            className="bg-zinc-900 p-6 rounded-2xl mt-6 max-w-md mx-auto hover:scale-105 transition duration-300"
          >
            <h3 className="text-2xl font-bold">
              {student.name}
            </h3>

            <p className="text-zinc-300 mt-2">
              {student.email}
            </p>

            <p className="text-zinc-400 mt-1">
              {student.studyLevel}
            </p>

            <button
              onClick={() => deleteStudent(student._id)}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg mt-4"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;