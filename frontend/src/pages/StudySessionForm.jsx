function StudySessionForm({
  topic,
  setTopic,
  duration,
  setDuration,
  productivityScore,
  setProductivityScore,
  studentId,
  setStudentId,
  courseId,
  setCourseId,
  students,
  courses,
  editingId,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="max-w-md mx-auto bg-zinc-900 p-6 rounded-2xl space-y-4 mb-10"
    >
      <input
        type="text"
        placeholder="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
      />

      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
      />

      <input
        type="number"
        placeholder="Productivity Score (1-10)"
        value={productivityScore}
        onChange={(e) => setProductivityScore(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
      />

      <select
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
      >
        <option value="">Select Student</option>

        {students.map((student) => (
          <option key={student._id} value={student._id}>
            {student.name}
          </option>
        ))}
      </select>

      <select
        value={courseId}
        onChange={(e) => setCourseId(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700"
      >
        <option value="">Select Course</option>

        {courses.map((course) => (
          <option key={course._id} value={course._id}>
            {course.title}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
      >
        {editingId ? "Update Study Session" : "Add Study Session"}
      </button>
    </form>
  );
}

export default StudySessionForm;