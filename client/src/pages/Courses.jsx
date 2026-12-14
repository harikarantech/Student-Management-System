import { useEffect, useState } from 'react';
import { createCourse, getCourses } from '../services/courseService';
import { validateCourseForm } from '../utils/validators';
import { useToast } from '../hooks/useToast';

const INITIAL_COURSE = {
  course_code: '',
  course_name: '',
  department: '',
  credits: '3',
};

export default function Courses() {
  const { showToast } = useToast();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [formValues, setFormValues] = useState(INITIAL_COURSE);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function loadCourses() {
    setLoading(true);
    setError('');
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateCourseForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const created = await createCourse({
        course_code: formValues.course_code.trim().toUpperCase(),
        course_name: formValues.course_name.trim(),
        department: formValues.department.trim(),
        credits: Number(formValues.credits),
      });
      setCourses((prev) => [...prev, created].sort((a, b) => a.course_code.localeCompare(b.course_code)));
      setFormValues(INITIAL_COURSE);
      setShowForm(false);
      showToast(`Course ${created.course_code} added.`, 'success');
    } catch (err) {
      if (err.details) setFormErrors(err.details);
      showToast(err.message || 'Could not create course.', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h2 className="page-title">Courses</h2>
          <p className="page-subtitle">Manage available courses for student enrollment.</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? 'Close Form' : '+ Add Course'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="form-card" noValidate>
          <h3 className="card-title" style={{ marginBottom: '1rem' }}>
            New Course
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="course_code" className="form-label">
                Course Code <span className="required">*</span>
              </label>
              <input
                id="course_code"
                name="course_code"
                type="text"
                className={`form-input ${formErrors.course_code ? 'input-error' : ''}`}
                placeholder="CS401"
                value={formValues.course_code}
                onChange={handleChange}
              />
              {formErrors.course_code && <p className="field-error">{formErrors.course_code}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="credits" className="form-label">
                Credits <span className="required">*</span>
              </label>
              <input
                id="credits"
                name="credits"
                type="number"
                min="1"
                max="10"
                className={`form-input ${formErrors.credits ? 'input-error' : ''}`}
                value={formValues.credits}
                onChange={handleChange}
              />
              {formErrors.credits && <p className="field-error">{formErrors.credits}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="course_name" className="form-label">
                Course Name <span className="required">*</span>
              </label>
              <input
                id="course_name"
                name="course_name"
                type="text"
                className={`form-input ${formErrors.course_name ? 'input-error' : ''}`}
                placeholder="Cloud Computing Architecture"
                value={formValues.course_name}
                onChange={handleChange}
              />
              {formErrors.course_name && <p className="field-error">{formErrors.course_name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="department" className="form-label">
                Department <span className="required">*</span>
              </label>
              <input
                id="department"
                name="department"
                type="text"
                className={`form-input ${formErrors.department ? 'input-error' : ''}`}
                placeholder="Computer Science"
                value={formValues.department}
                onChange={handleChange}
              />
              {formErrors.department && <p className="field-error">{formErrors.department}</p>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Create Course'}
            </button>
          </div>
        </form>
      )}

      <section className="card">
        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadCourses}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading courses...</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="empty-state">
            <p>No courses available yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Course Name</th>
                  <th>Department</th>
                  <th>Credits</th>
                  <th>Enrolled Students</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id}>
                    <td>
                      <span className="code-badge">{course.course_code}</span>
                    </td>
                    <td>
                      <strong>{course.course_name}</strong>
                    </td>
                    <td>{course.department}</td>
                    <td>{course.credits}</td>
                    <td>{course.enrolled_count ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
