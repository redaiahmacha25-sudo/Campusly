import { Mail, Pencil, Trash2 } from "lucide-react";
function StudentTable({
  students,
  onEdit,
  onDelete
}) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>STUDENT</th>
            <th>STUDENT ID</th>
            <th>COURSE</th>
            <th>YEAR</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-info">
                  <div className="student-avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <strong>{student.name}</strong>
                    <small>
                      <Mail size={12} />
                      {student.email}
                    </small>
                  </div>
                </div>
              </td>
              <td>
                STU-{student.id}
              </td>
              <td>
                {student.course}
              </td>
              <td>
                {student.year}
              </td>
              <td>
                <span
                  className={`status ${student.status.toLowerCase()}`}
                >
                  {student.status}
                </span>
              </td>
              <td>
                <div className="actions">
                  <button
                    aria-label="Edit student"
                    title="Edit student"
                    onClick={() => onEdit(student)}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    aria-label="Delete student"
                    title="Delete student"
                    onClick={() => onDelete(student.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="6" className="empty">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export default StudentTable;
