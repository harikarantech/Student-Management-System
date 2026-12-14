const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export function validateStudentForm(values) {
  const errors = {};

  if (!values.student_code.trim()) {
    errors.student_code = 'Student code is required.';
  } else if (values.student_code.trim().length > 30) {
    errors.student_code = 'Student code must be 30 characters or fewer.';
  }

  if (!values.first_name.trim()) {
    errors.first_name = 'First name is required.';
  } else if (values.first_name.trim().length > 80) {
    errors.first_name = 'First name must be 80 characters or fewer.';
  }

  if (!values.last_name.trim()) {
    errors.last_name = 'Last name is required.';
  } else if (values.last_name.trim().length > 80) {
    errors.last_name = 'Last name must be 80 characters or fewer.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (values.phone.trim() && !PHONE_REGEX.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number (7–20 characters).';
  }

  if (!values.department.trim()) {
    errors.department = 'Department is required.';
  } else if (values.department.trim().length > 100) {
    errors.department = 'Department must be 100 characters or fewer.';
  }

  const year = Number(values.year_of_study);
  if (!values.year_of_study || !Number.isInteger(year) || year < 1 || year > 6) {
    errors.year_of_study = 'Select a valid year of study (1–6).';
  }

  if (!['active', 'inactive'].includes(values.status)) {
    errors.status = 'Select a valid status.';
  }

  return errors;
}

export function validateCourseForm(values) {
  const errors = {};
  if (!values.course_code.trim()) {
    errors.course_code = 'Course code is required.';
  }
  if (!values.course_name.trim()) {
    errors.course_name = 'Course name is required.';
  }
  if (!values.department.trim()) {
    errors.department = 'Department is required.';
  }
  const credits = Number(values.credits);
  if (!Number.isInteger(credits) || credits < 1 || credits > 10) {
    errors.credits = 'Credits must be between 1 and 10.';
  }
  return errors;
}
