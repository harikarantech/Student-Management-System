const { pool } = require('../config/db');
const { AppError } = require('../middleware/errorHandler');

async function listStudents({ search = '', department = '', status = '', page = 1, limit = 10 }) {
  const safePage = Math.max(1, Number.parseInt(page, 10) || 1);
  const safeLimit = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 10));
  const offset = (safePage - 1) * safeLimit;

  const conditions = [];
  const params = [];

  if (search && search.trim()) {
    const pattern = `%${search.trim()}%`;
    conditions.push(`(
      student_code LIKE ?
      OR first_name LIKE ?
      OR last_name LIKE ?
      OR CONCAT(first_name, ' ', last_name) LIKE ?
      OR email LIKE ?
      OR department LIKE ?
    )`);
    params.push(pattern, pattern, pattern, pattern, pattern, pattern);
  }

  if (department && department.trim()) {
    conditions.push('department = ?');
    params.push(department.trim());
  }

  if (status && ['active', 'inactive'].includes(status.trim().toLowerCase())) {
    conditions.push('status = ?');
    params.push(status.trim().toLowerCase());
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total FROM students ${whereClause}`,
    params
  );
  const total = countRows[0].total;

  const [rows] = await pool.query(
    `SELECT
       id, student_code, first_name, last_name, email, phone,
       department, year_of_study, status, created_at, updated_at
     FROM students
     ${whereClause}
     ORDER BY created_at DESC, id DESC
     LIMIT ? OFFSET ?`,
    [...params, safeLimit, offset]
  );

  const [deptRows] = await pool.query(
    'SELECT DISTINCT department FROM students ORDER BY department ASC'
  );

  return {
    data: rows,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.max(1, Math.ceil(total / safeLimit)),
    },
    filters: {
      departments: deptRows.map((row) => row.department),
    },
  };
}

async function getDashboardStats() {
  const [[studentCounts]] = await pool.query(`
    SELECT
      COUNT(*) AS totalStudents,
      SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS activeStudents,
      SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END) AS inactiveStudents,
      COUNT(DISTINCT department) AS totalDepartments
    FROM students
  `);

  const [[courseCounts]] = await pool.query('SELECT COUNT(*) AS totalCourses FROM courses');
  const [[enrollmentCounts]] = await pool.query('SELECT COUNT(*) AS totalEnrollments FROM enrollments');

  const [recentStudents] = await pool.query(`
    SELECT
      id, student_code, first_name, last_name, email,
      department, year_of_study, status, created_at
    FROM students
    ORDER BY created_at DESC, id DESC
    LIMIT 5
  `);

  const [departmentBreakdown] = await pool.query(`
    SELECT department, COUNT(*) AS count
    FROM students
    GROUP BY department
    ORDER BY count DESC, department ASC
  `);

  return {
    totalStudents: Number(studentCounts.totalStudents || 0),
    activeStudents: Number(studentCounts.activeStudents || 0),
    inactiveStudents: Number(studentCounts.inactiveStudents || 0),
    totalDepartments: Number(studentCounts.totalDepartments || 0),
    totalCourses: Number(courseCounts.totalCourses || 0),
    totalEnrollments: Number(enrollmentCounts.totalEnrollments || 0),
    recentStudents,
    departmentBreakdown,
  };
}

async function getStudentById(id) {
  const [rows] = await pool.query(
    `SELECT
       id, student_code, first_name, last_name, email, phone,
       department, year_of_study, status, created_at, updated_at
     FROM students
     WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) {
    throw new AppError(404, 'STUDENT_NOT_FOUND', `Student with ID ${id} was not found.`);
  }

  const [enrollments] = await pool.query(
    `SELECT
       e.id AS enrollment_id,
       e.course_id,
       e.enrolled_on,
       e.status,
       c.course_code,
       c.course_name,
       c.department,
       c.credits
     FROM enrollments e
     INNER JOIN courses c ON c.id = e.course_id
     WHERE e.student_id = ?
     ORDER BY e.enrolled_on DESC, e.id DESC`,
    [id]
  );

  return {
    ...rows[0],
    enrollments,
  };
}

async function createStudent(data) {
  const [result] = await pool.query(
    `INSERT INTO students
       (student_code, first_name, last_name, email, phone, department, year_of_study, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.student_code,
      data.first_name,
      data.last_name,
      data.email,
      data.phone,
      data.department,
      data.year_of_study,
      data.status,
    ]
  );

  return getStudentById(result.insertId);
}

async function updateStudent(id, data) {
  const [result] = await pool.query(
    `UPDATE students
     SET
       student_code = ?,
       first_name = ?,
       last_name = ?,
       email = ?,
       phone = ?,
       department = ?,
       year_of_study = ?,
       status = ?
     WHERE id = ?`,
    [
      data.student_code,
      data.first_name,
      data.last_name,
      data.email,
      data.phone,
      data.department,
      data.year_of_study,
      data.status,
      id,
    ]
  );

  if (result.affectedRows === 0) {
    throw new AppError(404, 'STUDENT_NOT_FOUND', `Student with ID ${id} was not found.`);
  }

  return getStudentById(id);
}

async function deleteStudent(id) {
  const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    throw new AppError(404, 'STUDENT_NOT_FOUND', `Student with ID ${id} was not found.`);
  }
}

module.exports = {
  listStudents,
  getDashboardStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
