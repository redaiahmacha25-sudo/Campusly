
import { useState, useEffect } from "react";

import StudentForm from "./components/StudentForm";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import StudentTable from "./components/StudentTable";
import Attendance from "./components/Attendance";
import Reports from "./components/Reports";
import Login from "./components/Login";

import {
  GraduationCap,
  Users,
  UserPlus,
  Search,
  BookOpen,
  CalendarDays,
  Download
} from "lucide-react";

import "./App.css";

const STUDENTS_STORAGE_KEY = "campusly-students-v2";
const THEME_STORAGE_KEY = "campusly-theme";

const initialStudents = [];

const courses = [
  "Computer Science",
  "Information Technology",
  "Data Science",
  "Electronics",
  "Mechanical Engineering",
  "Civil Engineering"
];

function App() {

  // ADMIN LOGIN
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem("campusly-admin-login") === "true"
  );

  const [currentPage, setCurrentPage] = useState("Dashboard");

  // DARK MODE
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem(THEME_STORAGE_KEY) === "dark"
  );

  useEffect(() => {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  // STUDENT RECORDS
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem(
        STUDENTS_STORAGE_KEY
      );

      return savedStudents
        ? JSON.parse(savedStudents)
        : initialStudents;

    } catch (error) {
      console.error("Unable to load students:", error);
      return initialStudents;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  // SAVE STUDENTS
  useEffect(() => {
    localStorage.setItem(
      STUDENTS_STORAGE_KEY,
      JSON.stringify(students)
    );
  }, [students]);

  // SEARCH STUDENTS
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course} ${student.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const pendingStudents = students.filter(
    (student) => student.status === "Pending"
  ).length;

  // LOGIN
  function handleLogin() {
    sessionStorage.setItem("campusly-admin-login", "true");
    setIsLoggedIn(true);
  }
function sendNotification(title, message) {
  window.dispatchEvent(
    new CustomEvent("campusly-notification", {
      detail: {
        id: Date.now(),
        title,
        message,
        time: "Just now"
      }
    })
  );
}
  // LOGOUT
  function handleLogout() {
    sessionStorage.removeItem("campusly-admin-login");
    setIsLoggedIn(false);
    setCurrentPage("Dashboard");
  }

  // DELETE STUDENT
function deleteStudent(id) {
  if (window.confirm("Are you sure you want to delete this student?")) {

    const student = students.find((item) => item.id === id);

    setStudents((prev) =>
      prev.filter((item) => item.id !== id)
    );

    sendNotification(
      "Student Deleted",
      `${student?.name || "Student"} record was deleted.`
    );
  }
}
  // ADD OR EDIT STUDENT
function saveStudent(studentData) {

  if (editingStudent) {

    setStudents((prev) =>
      prev.map((student) =>
        student.id === editingStudent.id
          ? {
              ...student,
              ...studentData,
              id: editingStudent.id
            }
          : student
      )
    );

    sendNotification(
      "Student Updated",
      `${studentData.name} details updated successfully.`
    );

  } else {

    setStudents((prev) => [
      {
        ...studentData,
        id: studentData.id || Date.now()
      },
      ...prev
    ]);

    sendNotification(
      "New Student Added",
      `${studentData.name} registered successfully.`
    );

  }

  setEditingStudent(null);
  setShowForm(false);
}

  // EXPORT STUDENTS
  function exportStudents() {
    if (students.length === 0) {
      alert("No student records available to export.");
      return;
    }

    const headers = [
      "ID",
      "Name",
      "Email",
      "Course",
      "Year",
      "Status"
    ];

    const rows = students.map((student) => [
      student.id,
      student.name,
      student.email,
      student.course,
      student.year,
      student.status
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

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Campusly_Students.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  // STUDENT FORM
  function openAddForm() {
    setEditingStudent(null);
    setShowForm(true);
  }

  function openEditForm(student) {
    setEditingStudent(student);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingStudent(null);
  }

  // PAGE DETAILS
  const pageDetails = {
    Dashboard: {
      title: "Student Overview",
      description: "Manage your students and academic information."
    },

    Students: {
      title: "Student Directory",
      description: "View and manage all registered students."
    },

    Courses: {
      title: "Academic Courses",
      description: "Explore the courses offered by Campusly."
    },

    Attendance: {
      title: "Student Attendance",
      description: "Track daily attendance and manage student records."
    },

    Reports: {
      title: "Reports & Analytics",
      description: "Understand your campus performance through data."
    }
  };

  // LOGIN PAGE
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`app ${isDarkMode ? "dark-mode" : ""}`}>

      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {mobileMenuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <main className="main-content">

        <Navbar
          onMenuClick={() => setMobileMenuOpen(true)}
          onLogout={handleLogout}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((prev) => !prev)}
        />

        {/* PAGE HEADING */}
        <section className="heading">

          <div>
            <p className="eyebrow">
              YOUR CAMPUS, IN CONTROL
            </p>

            <h1>
              {pageDetails[currentPage].title}<span>.</span>
            </h1>

            <p>
              {pageDetails[currentPage].description}
            </p>
          </div>

          {(currentPage === "Dashboard" ||
            currentPage === "Students") && (

            <button
              className="add-button"
              onClick={openAddForm}
            >
              <UserPlus size={18} />
              Add Student
            </button>

          )}

        </section>

        {/* DASHBOARD */}
        {currentPage === "Dashboard" && (
          <>
            <section className="stats">

              <StatCard
                icon={<Users />}
                title="Total Students"
                value={students.length}
                color="purple"
              />

              <StatCard
                icon={<GraduationCap />}
                title="Active Students"
                value={activeStudents}
                color="green"
              />

              <StatCard
                icon={<CalendarDays />}
                title="Pending Review"
                value={pendingStudents}
                color="orange"
              />

              <StatCard
                icon={<BookOpen />}
                title="Courses Offered"
                value={courses.length}
                color="blue"
              />

            </section>

            <section className="student-panel">

              <div className="panel-heading">

                <div>
                  <h2>All Students</h2>
                  <p>Manage your student records.</p>
                </div>

                <button
                  className="export-button"
                  onClick={exportStudents}
                >
                  <Download size={16} />
                  Export
                </button>

              </div>

              <div className="search-container">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search students by name, email or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <StudentTable
                students={filteredStudents}
                onEdit={openEditForm}
                onDelete={deleteStudent}
              />

            </section>
          </>
        )}

        {/* STUDENTS */}
        {currentPage === "Students" && (
          <section className="student-panel">

            <div className="panel-heading">

              <div>
                <h2>Student Records</h2>
                <p>
                  Total registered students: {students.length}
                </p>
              </div>

              <button
                className="export-button"
                onClick={exportStudents}
              >
                <Download size={16} />
                Export
              </button>

            </div>

            <div className="search-container">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search students by name, email or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <StudentTable
              students={filteredStudents}
              onEdit={openEditForm}
              onDelete={deleteStudent}
            />

          </section>
        )}

        {/* COURSES */}
        {currentPage === "Courses" && (
          <section className="student-panel">

            <div className="panel-heading">
              <div>
                <h2>Available Courses</h2>
                <p>
                  Total courses offered: {courses.length}
                </p>
              </div>
            </div>

            <div className="table-container">
              <table>

                <thead>
                  <tr>
                    <th>COURSE ID</th>
                    <th>COURSE NAME</th>
                    <th>ENROLLED STUDENTS</th>
                  </tr>
                </thead>

                <tbody>
                  {courses.map((course, index) => {
                    const enrolledCount = students.filter(
                      (student) => student.course === course
                    ).length;

                    return (
                      <tr key={course}>
                        <td>CRS-00{index + 1}</td>
                        <td>{course}</td>
                        <td>{enrolledCount}</td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>

          </section>
        )}

        {/* ATTENDANCE */}
        {currentPage === "Attendance" && (
          <Attendance students={students} />
        )}

        {/* REPORTS */}
        {currentPage === "Reports" && (
          <Reports
            students={students}
            courses={courses}
          />
        )}

        <footer>
          © 2026 Campusly | CODOMAX INTERNSHIP
        </footer>

      </main>

      {/* STUDENT FORM */}
      {showForm && (
        <StudentForm
          onClose={closeForm}
          onAddStudent={saveStudent}
          initialData={editingStudent}
        />
      )}

    </div>
  );
}

export default App;
