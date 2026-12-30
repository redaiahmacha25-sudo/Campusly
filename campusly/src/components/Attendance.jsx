
import { useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  CheckCheck,
  Download
} from "lucide-react";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getAttendance(date) {
  try {
    return JSON.parse(
      localStorage.getItem(`campusly-attendance-${date}`)
    ) || {};
  } catch {
    return {};
  }
}

function Attendance({ students }) {
  const [selectedDate, setSelectedDate] = useState(getToday);
  const [attendance, setAttendance] = useState(() =>
    getAttendance(getToday())
  );

  useEffect(() => {
    localStorage.setItem(
      `campusly-attendance-${selectedDate}`,
      JSON.stringify(attendance)
    );
  }, [attendance, selectedDate]);

  function handleDateChange(date) {
    setSelectedDate(date);
    setAttendance(getAttendance(date));
  }

  function markAttendance(studentId, status) {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status
    }));
  }

  function markAllPresent() {
    const updatedAttendance = {};

    students.forEach((student) => {
      updatedAttendance[student.id] = "Present";
    });

    setAttendance(updatedAttendance);
  }

  // Export attendance for the selected date
  function exportAttendance() {
    if (students.length === 0) {
      alert("No student records available to export.");
      return;
    }

    const headers = [
      "Student ID",
      "Name",
      "Email",
      "Course",
      "Year",
      "Date",
      "Attendance Status"
    ];

    const rows = students.map((student) => [
      student.id,
      student.name,
      student.email,
      student.course,
      student.year,
      selectedDate,
      attendance[student.id] || "Unmarked"
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Campusly_Attendance_${selectedDate}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  const presentCount = students.filter(
    (student) => attendance[student.id] === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => attendance[student.id] === "Absent"
  ).length;

  const unmarkedCount =
    students.length - presentCount - absentCount;

  const percentage = students.length
    ? Math.round((presentCount / students.length) * 100)
    : 0;

  return (
    <div className="attendance-page">

      {/* ATTENDANCE STATISTICS */}
      <section className="attendance-stats">

        <div className="attendance-stat present-stat">
          <div className="attendance-stat-icon">
            <CheckCircle2 size={23} />
          </div>
          <div>
            <p>Present</p>
            <h2>{presentCount}</h2>
          </div>
        </div>

        <div className="attendance-stat absent-stat">
          <div className="attendance-stat-icon">
            <XCircle size={23} />
          </div>
          <div>
            <p>Absent</p>
            <h2>{absentCount}</h2>
          </div>
        </div>

        <div className="attendance-stat unmarked-stat">
          <div className="attendance-stat-icon">
            <Clock size={23} />
          </div>
          <div>
            <p>Unmarked</p>
            <h2>{unmarkedCount}</h2>
          </div>
        </div>

        <div className="attendance-stat percentage-stat">
          <div className="attendance-stat-icon">
            <Users size={23} />
          </div>
          <div>
            <p>Attendance Rate</p>
            <h2>{percentage}%</h2>
          </div>
        </div>

      </section>

      {/* ATTENDANCE MANAGEMENT */}
      <section className="student-panel attendance-panel">

        <div className="panel-heading attendance-heading">

          <div>
            <h2>Daily Attendance</h2>
            <p>Record and manage student attendance.</p>
          </div>

          <div className="attendance-heading-actions">

            <button
              className="export-button"
              onClick={exportAttendance}
              disabled={students.length === 0}
            >
              <Download size={16} />
              Export CSV
            </button>

            <button
              className="mark-all-button"
              onClick={markAllPresent}
              disabled={students.length === 0}
            >
              <CheckCheck size={17} />
              Mark All Present
            </button>

          </div>

        </div>

        {/* DATE SELECTOR */}
        <div className="attendance-toolbar">

          <div className="attendance-date">
            <CalendarDays size={19} />

            <label htmlFor="attendance-date">
              Attendance Date
            </label>

            <input
              id="attendance-date"
              name="attendanceDate"
              type="date"
              value={selectedDate}
              onChange={(e) => handleDateChange(e.target.value)}
            />
          </div>

          <div className="attendance-total">
            Total Students: <strong>{students.length}</strong>
          </div>

        </div>

        {/* ATTENDANCE TABLE */}
        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>COURSE</th>
                <th>ATTENDANCE STATUS</th>
              </tr>
            </thead>

            <tbody>

              {students.map((student) => {
                const status = attendance[student.id] || "Unmarked";

                return (
                  <tr key={student.id}>

                    <td>
                      <div className="student-info">
                        <div className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{student.name}</strong>
                          <small>{student.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>STU-{student.id}</td>

                    <td>{student.course}</td>

                    <td>
                      <div className="attendance-actions">

                        <button
                          className={`attendance-btn present-btn ${
                            status === "Present" ? "selected" : ""
                          }`}
                          onClick={() =>
                            markAttendance(student.id, "Present")
                          }
                        >
                          <CheckCircle2 size={15} />
                          Present
                        </button>

                        <button
                          className={`attendance-btn absent-btn ${
                            status === "Absent" ? "selected" : ""
                          }`}
                          onClick={() =>
                            markAttendance(student.id, "Absent")
                          }
                        >
                          <XCircle size={15} />
                          Absent
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}

              {students.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty">
                    No students available. Add students first.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        <div className="attendance-footer">
          <span>
            <CheckCircle2 size={15} />
            {presentCount} Present
          </span>

          <span>
            <XCircle size={15} />
            {absentCount} Absent
          </span>

          <span>
            <Clock size={15} />
            {unmarkedCount} Unmarked
          </span>
        </div>

      </section>

    </div>
  );
}

export default Attendance;
