const { AppError } = require('../middleware/errorHandler');

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_ENROLLMENT_STATUSES = ['enrolled', 'completed', 'dropped'];

function validateEnrollmentPayload(payload = {}) {
  const details = {};

  const student_id = Number(payload.student_id);
  const course_id = Number(payload.course_id);
  const enrolled_on = payload.enrolled_on
    ? String(payload.enrolled_on).trim()
    : new Date().toISOString().slice(0, 10);
  const status = payload.status ? String(payload.status).trim().toLowerCase() : 'enrolled';

  if (!Number.isInteger(student_id) || student_id <= 0) {
    details.student_id = 'A valid student ID is required.';
  }

  if (!Number.isInteger(course_id) || course_id <= 0) {
    details.course_id = 'A valid course ID is required.';
  }

  if (!DATE_REGEX.test(enrolled_on) || Number.isNaN(Date.parse(enrolled_on))) {
    details.enrolled_on = 'Enrollment date must be a valid YYYY-MM-DD date.';
  }

  if (!ALLOWED_ENROLLMENT_STATUSES.includes(status)) {
    details.status = 'Status must be enrolled, completed, or dropped.';
  }

  if (Object.keys(details).length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Please correct the highlighted fields.', details);
  }

  return {
    student_id,
    course_id,
    enrolled_on,
    status,
  };
}

function validateEnrollmentStatus(status) {
  const normalized = typeof status === 'string' ? status.trim().toLowerCase() : '';
  if (!ALLOWED_ENROLLMENT_STATUSES.includes(normalized)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Status must be enrolled, completed, or dropped.', {
      status: 'Status must be enrolled, completed, or dropped.',
    });
  }
  return normalized;
}

function validateCoursePayload(payload = {}) {
  const details = {};
  const course_code = typeof payload.course_code === 'string' ? payload.course_code.trim().toUpperCase() : '';
  const course_name = typeof payload.course_name === 'string' ? payload.course_name.trim() : '';
  const department = typeof payload.department === 'string' ? payload.department.trim() : '';
  const credits = payload.credits === undefined || payload.credits === '' ? 3 : Number(payload.credits);

  if (!course_code) {
    details.course_code = 'Course code is required.';
  } else if (course_code.length > 30) {
    details.course_code = 'Course code must be 30 characters or fewer.';
  }

  if (!course_name) {
    details.course_name = 'Course name is required.';
  } else if (course_name.length > 150) {
    details.course_name = 'Course name must be 150 characters or fewer.';
  }

  if (!department) {
    details.department = 'Department is required.';
  } else if (department.length > 100) {
    details.department = 'Department must be 100 characters or fewer.';
  }

  if (!Number.isInteger(credits) || credits < 1 || credits > 10) {
    details.credits = 'Credits must be an integer between 1 and 10.';
  }

  if (Object.keys(details).length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Please correct the highlighted fields.', details);
  }

  return {
    course_code,
    course_name,
    department,
    credits,
  };
}

module.exports = {
  validateEnrollmentPayload,
  validateEnrollmentStatus,
  validateCoursePayload,
};
