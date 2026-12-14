import { useEffect, useState } from 'react';
import { validateStudentForm } from '../utils/validators';

const DEFAULT_VALUES = {
  student_code: '',
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  department: '',
  year_of_study: '1',
  status: 'active',
};

const SUGGESTED_DEPARTMENTS = [
  'Computer Science',
  'Data Science',
  'Electronics',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
];

export default function StudentForm({
  initialValues = null,
  serverErrors = null,
  submitting = false,
  submitLabel = 'Save Student',
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setValues({
        student_code: initialValues.student_code || '',
        first_name: initialValues.first_name || '',
        last_name: initialValues.last_name || '',
        email: initialValues.email || '',
        phone: initialValues.phone || '',
        department: initialValues.department || '',
        year_of_study: String(initialValues.year_of_study ?? '1'),
        status: initialValues.status || 'active',
      });
    }
  }, [initialValues]);

  useEffect(() => {
    if (serverErrors && typeof serverErrors === 'object') {
      setErrors((prev) => ({ ...prev, ...serverErrors }));
    }
  }, [serverErrors]);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateStudentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      student_code: values.student_code.trim(),
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      department: values.department.trim(),
      year_of_study: Number(values.year_of_study),
      status: values.status,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="form-card">
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="student_code" className="form-label">
            Student Code <span className="required">*</span>
          </label>
          <input
            id="student_code"
            name="student_code"
            type="text"
            className={`form-input ${errors.student_code ? 'input-error' : ''}`}
            placeholder="e.g. STU2026015"
            value={values.student_code}
            onChange={handleChange}
          />
          {errors.student_code && <p className="field-error">{errors.student_code}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="status" className="form-label">
            Enrollment Status <span className="required">*</span>
          </label>
          <select
            id="status"
            name="status"
            className={`form-select ${errors.status ? 'input-error' : ''}`}
            value={values.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          {errors.status && <p className="field-error">{errors.status}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="first_name" className="form-label">
            First Name <span className="required">*</span>
          </label>
          <input
            id="first_name"
            name="first_name"
            type="text"
            className={`form-input ${errors.first_name ? 'input-error' : ''}`}
            placeholder="Aarav"
            value={values.first_name}
            onChange={handleChange}
          />
          {errors.first_name && <p className="field-error">{errors.first_name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="last_name" className="form-label">
            Last Name <span className="required">*</span>
          </label>
          <input
            id="last_name"
            name="last_name"
            type="text"
            className={`form-input ${errors.last_name ? 'input-error' : ''}`}
            placeholder="Sharma"
            value={values.last_name}
            onChange={handleChange}
          />
          {errors.last_name && <p className="field-error">{errors.last_name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'input-error' : ''}`}
            placeholder="aarav@example.com"
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`form-input ${errors.phone ? 'input-error' : ''}`}
            placeholder="9876543210"
            value={values.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="field-error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="department" className="form-label">
            Department <span className="required">*</span>
          </label>
          <input
            id="department"
            name="department"
            list="department-options"
            type="text"
            className={`form-input ${errors.department ? 'input-error' : ''}`}
            placeholder="Computer Science"
            value={values.department}
            onChange={handleChange}
          />
          <datalist id="department-options">
            {SUGGESTED_DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept} />
            ))}
          </datalist>
          {errors.department && <p className="field-error">{errors.department}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="year_of_study" className="form-label">
            Year of Study <span className="required">*</span>
          </label>
          <select
            id="year_of_study"
            name="year_of_study"
            className={`form-select ${errors.year_of_study ? 'input-error' : ''}`}
            value={values.year_of_study}
            onChange={handleChange}
          >
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
            <option value="5">5th Year</option>
            <option value="6">6th Year</option>
          </select>
          {errors.year_of_study && <p className="field-error">{errors.year_of_study}</p>}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
