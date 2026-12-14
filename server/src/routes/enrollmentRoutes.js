const express = require('express');
const enrollmentController = require('../controllers/enrollmentController');

const router = express.Router();

router.post('/', enrollmentController.createEnrollment);
router.patch('/:id', enrollmentController.updateEnrollmentStatus);
router.delete('/:id', enrollmentController.deleteEnrollment);

module.exports = router;
