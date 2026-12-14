class AppError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;
  }
}

function errorHandler(err, req, res, next) {
  // Handle malformed JSON bodies
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Request body contains invalid JSON.',
      },
    });
  }

  // Handle MySQL duplicate entry errors
  if (err && err.code === 'ER_DUP_ENTRY') {
    const msg = err.sqlMessage || '';
    let fieldMessage = 'A record with this unique value already exists.';
    const details = {};

    if (msg.includes('student_code')) {
      fieldMessage = 'A student with this student code already exists.';
      details.student_code = fieldMessage;
    } else if (msg.includes('email')) {
      fieldMessage = 'A student with this email address already exists.';
      details.email = fieldMessage;
    } else if (msg.includes('course_code')) {
      fieldMessage = 'A course with this course code already exists.';
      details.course_code = fieldMessage;
    } else if (msg.includes('uq_student_course')) {
      fieldMessage = 'This student is already enrolled in the selected course.';
      details.course_id = fieldMessage;
    }

    return res.status(409).json({
      error: {
        code: 'CONFLICT',
        message: fieldMessage,
        ...(Object.keys(details).length > 0 ? { details } : {}),
      },
    });
  }

  // Handle MySQL foreign key constraint errors
  if (err && err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Referenced student or course does not exist.',
      },
    });
  }

  if (err && err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({
      error: {
        code: 'CONFLICT',
        message: 'Cannot delete this record because other records depend on it.',
      },
    });
  }

  // Operational application errors
  if (err && err.isOperational) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
  }

  // Unexpected server errors (never leak stack traces or DB internals to the browser)
  console.error('[Server Error]', err);
  return res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred. Please try again later.',
    },
  });
}

module.exports = {
  AppError,
  errorHandler,
};
