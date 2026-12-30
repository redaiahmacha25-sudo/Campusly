
import { useMemo } from "react";
import {
  Users,
  UserCheck,
  UserX,
  BookOpen,
  CalendarDays,
  TrendingUp,
  BarChart3
} from "lucide-react";

function Reports({ students, courses }) {
  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const pendingStudents = students.filter(
    (student) => student.status === "Pending"
  ).length;

  // Read all attendance dates from LocalStorage
  const attendanceData = useMemo(() => {
    const records = [];

    Object.keys(localStorage).forEach((key) => {
      if (!key.startsWith("campusly-attendance-")) return;

      const date = key.replace("campusly-attendance-", "");

      try {
        const attendance = JSON.parse(localStorage.getItem(key)) || {};

        const present = Object.values(attendance).filter(
          (status) => status === "Present"
        ).length;

        const absent = Object.values(attendance).filter(
          (status) => status === "Absent"
        ).length;

        const totalMarked = present + absent;

        records.push({
          date,
          present,
          absent,
          totalMarked,
          rate: totalMarked
            ? Math.round((present / totalMarked) * 100)
            : 0
        });
      } catch (error) {
        console.error("Unable to read attendance:", error);
      }
    });

    return records.sort((a, b) => b.date.localeCompare(a.date));
  }, [students]);

  const totalPresent = attendanceData.reduce(
    (sum, record) => sum + record.present,
    0
  );

  const totalAbsent = attendanceData.reduce(
    (sum, record) => sum + record.absent,
    0
  );

  const totalMarked = totalPresent + totalAbsent;

  const overallRate = totalMarked
    ? Math.round((totalPresent / totalMarked) * 100)
    : 0;

  // Course-wise student count
  const courseData = courses.map((course) => ({
    name: course,
    count: students.filter(
      (student) => student.course === course
    ).length
  }));

  const highestCourseCount = Math.max(
    ...courseData.map((course) => course.count),
    1
  );

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    );
  }

  return (
    <div className="reports-page">

      {/* OVERVIEW CARDS */}
      <section className="reports-stats">

        <div className="report-card report-purple">
          <div className="report-card-top">
            <span>Total Students</span>
            <Users size={21} />
          </div>
          <h2>{students.length}</h2>
          <p>Registered students</p>
        </div>

        <div className="report-card report-green">
          <div className="report-card-top">
            <span>Active Students</span>
            <UserCheck size={21} />
          </div>
          <h2>{activeStudents}</h2>
          <p>Currently active</p>
        </div>

        <div className="report-card report-orange">
          <div className="report-card-top">
            <span>Pending Students</span>
            <UserX size={21} />
          </div>
          <h2>{pendingStudents}</h2>
          <p>Awaiting review</p>
        </div>

        <div className="report-card report-blue">
          <div className="report-card-top">
            <span>Courses Offered</span>
            <BookOpen size={21} />
          </div>
          <h2>{courses.length}</h2>
          <p>Academic programs</p>
        </div>

      </section>

      {/* ATTENDANCE SUMMARY */}
      <section className="student-panel report-attendance-panel">

        <div className="panel-heading">
          <div>
            <h2>Attendance Analytics</h2>
            <p>Summary of all saved attendance records.</p>
          </div>

          <div className="report-rate">
            <TrendingUp size={18} />
            {overallRate}% Attendance
          </div>
        </div>

        <div className="report-attendance-grid">

          <div className="report-attendance-item">
            <span className="report-dot present-dot"></span>
            <div>
              <p>Total Present</p>
              <h2>{totalPresent}</h2>
            </div>
          </div>

          <div className="report-attendance-item">
            <span className="report-dot absent-dot"></span>
            <div>
              <p>Total Absent</p>
              <h2>{totalAbsent}</h2>
            </div>
          </div>

          <div className="report-attendance-item">
            <span className="report-dot marked-dot"></span>
            <div>
              <p>Total Marked</p>
              <h2>{totalMarked}</h2>
            </div>
          </div>

        </div>

        <div className="report-progress-area">
          <div className="report-progress-label">
            <strong>Overall Attendance Rate</strong>
            <strong>{overallRate}%</strong>
          </div>

          <div className="report-progress-track">
            <div
              className="report-progress-fill"
              style={{ width: `${overallRate}%` }}
            ></div>
          </div>

          <p>
            {totalMarked === 0
              ? "No attendance has been marked yet."
              : `${totalPresent} present out of ${totalMarked} marked attendance records.`}
          </p>
        </div>

      </section>

      {/* COURSE DISTRIBUTION */}
      <section className="student-panel report-course-panel">

        <div className="panel-heading">
          <div>
            <h2>Course-wise Distribution</h2>
            <p>Number of students enrolled in each course.</p>
          </div>

          <BarChart3 size={22} color="#6554d9" />
        </div>

        <div className="course-chart">

          {courseData.map((course) => {
            const percentage = students.length
              ? Math.round((course.count / students.length) * 100)
              : 0;

            return (
              <div className="course-chart-row" key={course.name}>

                <div className="course-chart-info">
                  <strong>{course.name}</strong>
                  <span>
                    {course.count} {course.count === 1 ? "student" : "students"}
                  </span>
                </div>

                <div className="course-chart-track">
                  <div
                    className="course-chart-fill"
                    style={{
                      width: `${(course.count / highestCourseCount) * 100}%`
                    }}
                  ></div>
                </div>

                <span className="course-chart-percentage">
                  {percentage}%
                </span>

              </div>
            );
          })}

        </div>

      </section>

      {/* DAILY ATTENDANCE HISTORY */}
      <section className="student-panel report-history-panel">

        <div className="panel-heading">
          <div>
            <h2>Attendance History</h2>
            <p>Daily attendance records saved in Campusly.</p>
          </div>

          <CalendarDays size={22} color="#6554d9" />
        </div>

        {attendanceData.length > 0 ? (

          <div className="table-container">

            <table>
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>PRESENT</th>
                  <th>ABSENT</th>
                  <th>MARKED</th>
                  <th>ATTENDANCE RATE</th>
                </tr>
              </thead>

              <tbody>
                {attendanceData.map((record) => (
                  <tr key={record.date}>
                    <td>{formatDate(record.date)}</td>

                    <td>
                      <span className="history-present">
                        {record.present}
                      </span>
                    </td>

                    <td>
                      <span className="history-absent">
                        {record.absent}
                      </span>
                    </td>

                    <td>{record.totalMarked}</td>

                    <td>
                      <span className="history-rate">
                        {record.rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

        ) : (

          <div className="report-empty">
            <CalendarDays size={35} />
            <h3>No Attendance History</h3>
            <p>
              Mark student attendance to see daily reports here.
            </p>
          </div>

        )}

      </section>

    </div>
  );
}

export default Reports;
