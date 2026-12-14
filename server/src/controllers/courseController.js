const courseService = require('../services/courseService');
const { validateCoursePayload } = require('../validators/enrollmentValidator');

async function listCourses(req, res, next) {
  try {
    const courses = await courseService.listCourses({
      search: req.query.search,
      department: req.query.department,
    });
    res.status(200).json({ data: courses });
  } catch (err) {
    next(err);
  }
}

async function createCourse(req, res, next) {
  try {
    const validatedData = validateCoursePayload(req.body);
    const created = await courseService.createCourse(validatedData);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listCourses,
  createCourse,
};
