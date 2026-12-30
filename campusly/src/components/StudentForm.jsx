
import { useState } from "react";
import { X, UserPlus } from "lucide-react";

function StudentForm({ onClose, onAddStudent, initialData }) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    course: initialData?.course || "",
    year: initialData?.year || "",
    city: initialData?.city || ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (form.name.trim().length < 3) {
      newErrors.name = "Enter a valid name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!form.course) {
      newErrors.course = "Please select a course.";
    }

    if (!form.year) {
      newErrors.year = "Please select an academic year.";
    }

    if (!form.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const studentData = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      id: initialData ? initialData.id : Date.now(),
      status: initialData ? initialData.status : "Active"
    };

    onAddStudent(studentData);
  }

  return (
    <div className="modal-overlay">
      <div className="student-modal">

        <div className="modal-header">
          <div>
            <h2>
              {initialData ? "Edit Student" : "Register Student"}
            </h2>

            <p>
              {initialData
                ? "Update student information."
                : "Enter the student details below."}
            </p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="studentName">Full Name</label>

            <input
              type="text"
              id="studentName"
              name="name"
              autoComplete="name"
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange}
              required
            />

            {errors.name && <small>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="studentEmail">Email Address</label>

            <input
              type="email"
              id="studentEmail"
              name="email"
              autoComplete="email"
              placeholder="example@gmail.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            {errors.email && <small>{errors.email}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="studentPhone">Phone Number</label>

            <input
              type="tel"
              id="studentPhone"
              name="phone"
              autoComplete="tel"
              placeholder="10-digit phone number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            {errors.phone && <small>{errors.phone}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="studentCourse">Course</label>

            <select
              id="studentCourse"
              name="course"
              autoComplete="off"
              value={form.course}
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Data Science">Data Science</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
            </select>

            {errors.course && <small>{errors.course}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="studentYear">Academic Year</label>

            <select
              id="studentYear"
              name="year"
              autoComplete="off"
              value={form.year}
              onChange={handleChange}
              required
            >
              <option value="">Select Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>

            {errors.year && <small>{errors.year}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="studentCity">City</label>

            <input
              type="text"
              id="studentCity"
              name="city"
              autoComplete="address-level2"
              placeholder="Enter city"
              value={form.city}
              onChange={handleChange}
              required
            />

            {errors.city && <small>{errors.city}</small>}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-button"
            >
              <UserPlus size={17} />
              {initialData ? "Save Changes" : "Register Student"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default StudentForm;
