import StudySessionRow from "./StudySessionRow";

function StudySessionTable({ sessions, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse bg-zinc-900 rounded-2xl overflow-hidden">
        <thead>
          <tr className="bg-zinc-800 text-left">
            <th className="p-4">Topic</th>
            <th className="p-4">Duration</th>
            <th className="p-4">Productivity</th>
            <th className="p-4">Student</th>
            <th className="p-4">Course</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map((session) => (
            <StudySessionRow
              key={session._id}
              session={session}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudySessionTable;