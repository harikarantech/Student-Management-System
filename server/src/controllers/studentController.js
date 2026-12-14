const studentService = require('../services/studentService');
const { parsePositiveInt, validateStudentPayload } = require('../validators/studentValidator');

async function listStudents(req, res, next) {
  try {
    const result = await studentService.listStudents({
      search: req.query.search,
      department: req.query.department,
      status: req.query.status,
      page: req.query.page,
      limit: req.query.limit,
    });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function getDashboardStats(req, res, next) {
  try {
    const stats = await studentService.getDashboardStats();
    res.status(200).json({ data: stats });
  } catch (err) {
    next(err);
  }
}

async function getStudent(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id, 'Student ID');
    const student = await studentService.getStudentById(id);
    res.status(200).json({ data: student });
  } catch (err) {
    next(err);
  }
}

async function createStudent(req, res, next) {
  try {
    const validatedData = validateStudentPayload(req.body);
    const created = await studentService.createStudent(validatedData);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
}

async function updateStudent(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id, 'Student ID');
    const validatedData = validateStudentPayload(req.body);
    const updated = await studentService.updateStudent(id, validatedData);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id, 'Student ID');
    await studentService.deleteStudent(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listStudents,
  getDashboardStats,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
};
