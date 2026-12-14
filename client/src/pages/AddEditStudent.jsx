import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { createStudent, getStudent, updateStudent } from '../services/studentService';
import { useToast } from '../hooks/useToast';

export default function AddEditStudent() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [initialStudent, setInitialStudent] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [loadError, setLoadError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fieldErrors, setFieldErrors] = useState(null);

  useEffect(() => {
    if (!isEditMode) return;
    let active = true;

    async function loadStudent() {
      setLoading(true);
      setLoadError('');
      try {
        const student = await getStudent(id);
        if (active) setInitialStudent(student);
      } catch (err) {
        if (active) setLoadError(err.message || 'Could not load student record.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStudent();
    return () => {
      active = false;
    };
  }, [id, isEditMode]);

  async function handleSubmit(formData) {
    setSubmitting(true);
    setSubmitError('');
    setFieldErrors(null);

    try {
      if (isEditMode) {
        const updated = await updateStudent(id, formData);
        showToast('Student updated successfully.', 'success');
        navigate(`/students/${updated.id}`);
      } else {
        const created = await createStudent(formData);
        showToast('Student created successfully.', 'success');
        navigate(`/students/${created.id}`);
      }
    } catch (err) {
      setSubmitError(err.message || 'Unable to save student record.');
      if (err.details) {
        setFieldErrors(err.details);
      }
      showToast(err.message || 'Unable to save student record.', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading student record...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="card stack-md">
        <div className="alert alert-error">{loadError}</div>
        <div>
          <Link to="/students" className="btn btn-secondary">
            &larr; Back to Students
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h2 className="page-title">{isEditMode ? 'Edit Student' : 'Add New Student'}</h2>
          <p className="page-subtitle">
            {isEditMode
              ? 'Update student profile information and enrollment status.'
              : 'Enter student details below. Fields marked with * are required.'}
          </p>
        </div>
        <Link to={isEditMode ? `/students/${id}` : '/students'} className="btn btn-secondary">
          &larr; Back
        </Link>
      </div>

      {submitError && <div className="alert alert-error">{submitError}</div>}

      <StudentForm
        initialValues={initialStudent}
        serverErrors={fieldErrors}
        submitting={submitting}
        submitLabel={isEditMode ? 'Save Changes' : 'Create Student'}
        onSubmit={handleSubmit}
        onCancel={() => navigate(isEditMode ? `/students/${id}` : '/students')}
      />
    </div>
  );
}
