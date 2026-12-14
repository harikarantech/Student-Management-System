import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
import { deleteStudent, getStudent } from '../services/studentService';
import { getCourses } from '../services/courseService';
import {
  createEnrollment,
  deleteEnrollment,
  updateEnrollmentStatus,
} from '../services/enrollmentService';
import { formatDate, formatYear, getInitials } from '../utils/formatters';
import { useToast } from '../hooks/useToast';

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [enrolling, setEnrolling] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    setNotFound(false);
    try {
      const [studentData, courseList] = await Promise.all([getStudent(id), getCourses()]);
      setStudent(studentData);
      setCourses(courseList);
    } catch (err) {
      if (err.status === 404) {
        setNotFound(true);
      }
      setError(err.message || 'Failed to load student details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleDeleteStudent() {
    setDeleting(true);
    try {
      await deleteStudent(student.id);
      showToast('Student deleted successfully.', 'success');
      navigate('/students');
    } catch (err) {
      showToast(err.message || 'Failed to delete student.', 'error');
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  async function handleEnroll(e) {
    e.preventDefault();
    if (!selectedCourseId) return;
    setEnrolling(true);
    try {
      const created = await createEnrollment({
        student_id: student.id,
        course_id: Number(selectedCourseId),
      });
      setStudent((prev) => ({
        ...prev,
        enrollments: [created, ...(prev.enrollments || [])],
      }));
      setSelectedCourseId('');
      showToast(`Enrolled in ${created.course_code} — ${created.course_name}.`, 'success');
    } catch (err) {
      showToast(err.message || 'Failed to enroll student.', 'error');
    } finally {
      setEnrolling(false);
    }
  }

  async function handleStatusChange(enrollmentId, nextStatus) {
    try {
      const updated = await updateEnrollmentStatus(enrollmentId, nextStatus);
      setStudent((prev) => ({
        ...prev,
        enrollments: prev.enrollments.map((item) =>
          item.enrollment_id === enrollmentId ? updated : item
        ),
      }));
      showToast('Enrollment status updated.', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update enrollment status.', 'error');
    }
  }

  async function handleRemoveEnrollment(enrollmentId) {
    try {
      await deleteEnrollment(enrollmentId);
      setStudent((prev) => ({
        ...prev,
        enrollments: prev.enrollments.filter((item) => item.enrollment_id !== enrollmentId),
      }));
      showToast('Enrollment removed.', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to remove enrollment.', 'error');
    }
  }

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading student profile...</p>
      </div>
    );
  }

  if (notFound || error) {
    return (
      <div className="card empty-state">
        <h3>{notFound ? 'Student Not Found' : 'Error Loading Student'}</h3>
        <p>{error}</p>
        <Link to="/students" className="btn btn-primary btn-sm">
          &larr; Back to Students
        </Link>
      </div>
    );
  }

  const enrolledCourseIds = new Set((student.enrollments || []).map((e) => e.course_id));
  const availableCourses = courses.filter((course) => !enrolledCourseIds.has(course.id));

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div className="profile-header">
          <div className="avatar avatar-lg">{getInitials(student.first_name, student.last_name)}</div>
          <div>
            <h2 className="page-title">
              {student.first_name} {student.last_name}
            </h2>
            <div className="profile-meta">
              <span className="code-badge">{student.student_code}</span>
              <span className={`status-badge status-${student.status}`}>{student.status}</span>
            </div>
          </div>
        </div>

        <div className="header-actions">
          <Link to="/students" className="btn btn-secondary">
            &larr; Back
          </Link>
          <Link to={`/students/${student.id}/edit`} className="btn btn-primary">
            Edit Student
          </Link>
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </button>
        </div>
      </div>

      <section className="card">
        <div className="card-header">
          <h3 className="card-title">Profile Details</h3>
        </div>
        <dl className="detail-grid">
          <div>
            <dt>Email Address</dt>
            <dd>{student.email}</dd>
          </div>
          <div>
            <dt>Phone Number</dt>
            <dd>{student.phone || 'Not provided'}</dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{student.department}</dd>
          </div>
          <div>
            <dt>Year of Study</dt>
            <dd>{formatYear(student.year_of_study)}</dd>
          </div>
          <div>
            <dt>Created On</dt>
            <dd>{formatDate(student.created_at)}</dd>
          </div>
          <div>
            <dt>Last Updated</dt>
            <dd>{formatDate(student.updated_at)}</dd>
          </div>
        </dl>
      </section>

      <section className="card stack-md">
        <div className="card-header">
          <h3 className="card-title">Enrolled Courses ({student.enrollments?.length || 0})</h3>
        </div>

        <form className="enroll-form" onSubmit={handleEnroll}>
          <select
            className="form-select"
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            aria-label="Select a course to enroll"
            disabled={availableCourses.length === 0 || enrolling}
          >
            <option value="">
              {availableCourses.length === 0
                ? 'All available courses are already enrolled'
                : 'Select a course to enroll...'}
            </option>
            {availableCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.course_code} — {course.course_name} ({course.credits} credits)
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!selectedCourseId || enrolling}
          >
            {enrolling ? 'Enrolling...' : 'Enroll Course'}
          </button>
        </form>

        {student.enrollments && student.enrollments.length > 0 ? (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Credits</th>
                  <th>Enrolled On</th>
                  <th>Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {student.enrollments.map((enr) => (
                  <tr key={enr.enrollment_id}>
                    <td>
                      <strong>{enr.course_code}</strong> — {enr.course_name}
                    </td>
                    <td>{enr.department}</td>
                    <td>{enr.credits}</td>
                    <td>{formatDate(enr.enrolled_on)}</td>
                    <td>
                      <select
                        className="form-select select-compact"
                        value={enr.status}
                        onChange={(e) => handleStatusChange(enr.enrollment_id, e.target.value)}
                        aria-label={`Status for ${enr.course_code}`}
                      >
                        <option value="enrolled">Enrolled</option>
                        <option value="completed">Completed</option>
                        <option value="dropped">Dropped</option>
                      </select>
                    </td>
                    <td className="text-right">
                      <button
                        type="button"
                        className="btn btn-danger-outline btn-xs"
                        onClick={() => handleRemoveEnrollment(enr.enrollment_id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <p>This student is not enrolled in any courses yet.</p>
          </div>
        )}
      </section>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Student"
        message={`Are you sure you want to permanently delete ${student.first_name} ${student.last_name}?`}
        confirmLabel="Delete Student"
        loading={deleting}
        onConfirm={handleDeleteStudent}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
