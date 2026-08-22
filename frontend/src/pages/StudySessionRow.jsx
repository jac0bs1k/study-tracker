function StudySessionRow({ session, onEdit, onDelete }) {
  return (
    <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">
      <td className="p-4">
        {session.topic}
      </td>

      <td className="p-4">
        {session.duration} mins
      </td>

      <td className="p-4">
        {session.productivityScore}/10
      </td>

      <td className="p-4">
        {session.studentId?.name}
      </td>

      <td className="p-4">
        {session.courseId?.title}
      </td>

      <td className="p-4 space-x-2">
        <button
          onClick={() => onEdit(session)}
          className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(session._id)}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudySessionRow;