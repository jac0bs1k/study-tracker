import { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studyLevel, setStudyLevel] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/students");

      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createStudent = async (e) => {
  e.preventDefault();

  try {
    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/students/${editingId}`,
        {
          name,
          email,
          studyLevel,
        }
      );

      setEditingId(null);
    } else {
      await axios.post("http://localhost:5000/api/students", {
        name,
        email,
        studyLevel,
      });
    }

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
        await axios.delete(`http://localhost:5000/api/students/${id}`);

        fetchStudents();
    } catch (error) {
        console.log(error);
    }
  };
  
  const editStudent = (student) => {
  setEditingId(student._id);

  setName(student.name);
  setEmail(student.email);
  setStudyLevel(student.studyLevel);
  };

  return (
    <div>
      <h1>Students</h1>

      <form onSubmit={createStudent}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Study Level"
          value={studyLevel}
          onChange={(e) => setStudyLevel(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <hr />

      {students.map((student) => (
        <div key={student._id}>
          <h3>{student.name}</h3>
          <p>{student.email}</p>
          <p>{student.studyLevel}</p>
          <button onClick={() => deleteStudent(student._id)}>
            Delete
          </button>

          <button onClick={() => editStudent(student)}>
            Edit
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Students;