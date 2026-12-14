const { AppError } = require('../middleware/errorHandler');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;
const ALLOWED_STATUSES = ['active', 'inactive'];

function parsePositiveInt(value, fieldName = 'ID') {
  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0) {
    throw new AppError(400, 'INVALID_PARAMETER', `${fieldName} must be a positive integer.`);
  }
  return num;
}

function validateStudentPayload(payload = {}) {
  const details = {};

  const student_code = typeof payload.student_code === 'string' ? payload.student_code.trim() : '';
  const first_name = typeof payload.first_name === 'string' ? payload.first_name.trim() : '';
  const last_name = typeof payload.last_name === 'string' ? payload.last_name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
  const department = typeof payload.department === 'string' ? payload.department.trim() : '';
  const status = payload.status ? String(payload.status).trim().toLowerCase() : 'active';
  const year_of_study = Number(payload.year_of_study);

  if (!student_code) {
    details.student_code = 'Student code is required.';
  } else if (student_code.length > 30) {
    details.student_code = 'Student code must be 30 characters or fewer.';
  }

  if (!first_name) {
    details.first_name = 'First name is required.';
  } else if (first_name.length > 80) {
    details.first_name = 'First name must be 80 characters or fewer.';
  }

  if (!last_name) {
    details.last_name = 'Last name is required.';
  } else if (last_name.length > 80) {
    details.last_name = 'Last name must be 80 characters or fewer.';
  }

  if (!email) {
    details.email = 'Email address is required.';
  } else if (email.length > 150 || !EMAIL_REGEX.test(email)) {
    details.email = 'Please provide a valid email address.';
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    details.phone = 'Phone number must be 7 to 20 valid characters.';
  }

  if (!department) {
    details.department = 'Department is required.';
  } else if (department.length > 100) {
    details.department = 'Department must be 100 characters or fewer.';
  }

  if (payload.year_of_study === undefined || payload.year_of_study === '' || !Number.isInteger(year_of_study)) {
    details.year_of_study = 'Year of study must be a whole number.';
  } else if (year_of_study < 1 || year_of_study > 6) {
    details.year_of_study = 'Year of study must be between 1 and 6.';
  }

  if (!ALLOWED_STATUSES.includes(status)) {
    details.status = 'Status must be either active or inactive.';
  }

  if (Object.keys(details).length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Please correct the highlighted fields.', details);
  }

  return {
    student_code,
    first_name,
    last_name,
    email,
    phone: phone || null,
    department,
    year_of_study,
    status,
  };
}

module.exports = {
  parsePositiveInt,
  validateStudentPayload,
};
