const { pool } = require('../config/db');
const { AppError } = require('../middleware/errorHandler');

async function createEnrollment(data) {
  // Confirm student exists
  const [studentRows] = await pool.query('SELECT id FROM students WHERE id = ?', [data.student_id]);
  if (studentRows.length === 0) {
    throw new AppError(404, 'STUDENT_NOT_FOUND', `Student with ID ${data.student_id} was not found.`);
  }

  // Confirm course exists
  const [courseRows] = await pool.query('SELECT id FROM courses WHERE id = ?', [data.course_id]);
  if (courseRows.length === 0) {
    throw new AppError(404, 'COURSE_NOT_FOUND', `Course with ID ${data.course_id} was not found.`);
  }

  const [result] = await pool.query(
    `INSERT INTO enrollments (student_id, course_id, enrolled_on, status)
     VALUES (?, ?, ?, ?)`,
    [data.student_id, data.course_id, data.enrolled_on, data.status]
  );

  const [rows] = await pool.query(
    `SELECT
       e.id AS enrollment_id,
       e.student_id,
       e.course_id,
       e.enrolled_on,
       e.status,
       c.course_code,
       c.course_name,
       c.department,
       c.credits
     FROM enrollments e
     INNER JOIN courses c ON c.id = e.course_id
     WHERE e.id = ?`,
    [result.insertId]
  );

  return rows[0];
}

async function updateEnrollmentStatus(id, status) {
  const [result] = await pool.query(
    'UPDATE enrollments SET status = ? WHERE id = ?',
    [status, id]
  );

  if (result.affectedRows === 0) {
    throw new AppError(404, 'ENROLLMENT_NOT_FOUND', `Enrollment with ID ${id} was not found.`);
  }

  const [rows] = await pool.query(
    `SELECT
       e.id AS enrollment_id,
       e.student_id,
       e.course_id,
       e.enrolled_on,
       e.status,
       c.course_code,
       c.course_name,
       c.department,
       c.credits
     FROM enrollments e
     INNER JOIN courses c ON c.id = e.course_id
     WHERE e.id = ?`,
    [id]
  );

  return rows[0];
}

async function deleteEnrollment(id) {
  const [result] = await pool.query('DELETE FROM enrollments WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    throw new AppError(404, 'ENROLLMENT_NOT_FOUND', `Enrollment with ID ${id} was not found.`);
  }
}

module.exports = {
  createEnrollment,
  updateEnrollmentStatus,
  deleteEnrollment,
};
