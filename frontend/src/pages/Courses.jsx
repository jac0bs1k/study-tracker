import { useEffect, useState } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/courses");
      setCourses(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Courses</h1>

      {courses.map((course) => (
        <div key={course._id}>
          <h3>{course.title}</h3>
          <p>{course.code}</p>
          <p>Difficulty: {course.difficulty}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Courses;