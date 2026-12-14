const enrollmentService = require('../services/enrollmentService');
const { parsePositiveInt } = require('../validators/studentValidator');
const {
  validateEnrollmentPayload,
  validateEnrollmentStatus,
} = require('../validators/enrollmentValidator');

async function createEnrollment(req, res, next) {
  try {
    const validatedData = validateEnrollmentPayload(req.body);
    const enrollment = await enrollmentService.createEnrollment(validatedData);
    res.status(201).json({ data: enrollment });
  } catch (err) {
    next(err);
  }
}

async function updateEnrollmentStatus(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id, 'Enrollment ID');
    const status = validateEnrollmentStatus(req.body.status);
    const updated = await enrollmentService.updateEnrollmentStatus(id, status);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteEnrollment(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id, 'Enrollment ID');
    await enrollmentService.deleteEnrollment(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createEnrollment,
  updateEnrollmentStatus,
  deleteEnrollment,
};
