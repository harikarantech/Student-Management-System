const { pool } = require('../config/db');

async function listCourses({ search = '', department = '' } = {}) {
  const conditions = [];
  const params = [];

  if (search && search.trim()) {
    const pattern = `%${search.trim()}%`;
    conditions.push('(c.course_code LIKE ? OR c.course_name LIKE ? OR c.department LIKE ?)');
    params.push(pattern, pattern, pattern);
  }

  if (department && department.trim()) {
    conditions.push('c.department = ?');
    params.push(department.trim());
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const [rows] = await pool.query(
    `SELECT
       c.id,
       c.course_code,
       c.course_name,
       c.department,
       c.credits,
       COUNT(e.id) AS enrolled_count
     FROM courses c
     LEFT JOIN enrollments e ON e.course_id = c.id
     ${whereClause}
     GROUP BY c.id
     ORDER BY c.course_code ASC`,
    params
  );

  return rows;
}

async function createCourse(data) {
  const [result] = await pool.query(
    `INSERT INTO courses (course_code, course_name, department, credits)
     VALUES (?, ?, ?, ?)`,
    [data.course_code, data.course_name, data.department, data.credits]
  );

  const [rows] = await pool.query(
    'SELECT id, course_code, course_name, department, credits FROM courses WHERE id = ?',
    [result.insertId]
  );

  return { ...rows[0], enrolled_count: 0 };
}

module.exports = {
  listCourses,
  createCourse,
};
