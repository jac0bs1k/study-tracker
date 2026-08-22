import { useEffect, useState } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);

  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [difficulty, setDifficulty] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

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

  const createCourse = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/courses", {
        title,
        code,
        difficulty,
      });

      setTitle("");
      setCode("");
      setDifficulty("");

      fetchCourses();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCourse = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/courses/${id}`
      );

      fetchCourses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <h1 className="text-5xl font-bold text-center mb-10">
        Courses
      </h1>

      <form
        onSubmit={createCourse}
        className="max-w-md mx-auto bg-zinc-900 p-6 rounded-2xl space-y-4"
      >
        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />

        <input
          type="text"
          placeholder="Course Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />

        <input
          type="number"
          placeholder="Difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
        >
          Add Course
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {courses.map((course) => (
          <div
            key={course._id}
            className="bg-zinc-900 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-blue-400">
              {course.title}
            </h3>

            <p className="text-zinc-300 mt-3">
              Course Code: {course.code}
            </p>

            <p className="text-zinc-400 mt-2">
              Difficulty Level: {course.difficulty}
            </p>

            <div className="mt-5">
              <button
                onClick={() => deleteCourse(course._id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;