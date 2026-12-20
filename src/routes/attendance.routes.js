const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/attendance.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize }    = require('../middleware/role.middleware');
const { validate }     = require('../middleware/validate.middleware');

// Attendance
router.get('/all',    authenticate, authorize('admin'), ctrl.getAllAttendance);
router.get('/',       authenticate, ctrl.getMyAttendance);
router.post('/check-in',  authenticate, ctrl.checkIn);
router.post('/check-out', authenticate, ctrl.checkOut);

// Regularize
router.get('/regularize/all', authenticate, authorize('admin'), ctrl.getAllRegularize);
router.get('/regularize',     authenticate, ctrl.getMyRegularize);
router.post('/regularize',    authenticate, ctrl.regularizeValidation, validate, ctrl.applyRegularize);
router.put('/regularize/:id/status', authenticate, authorize('admin'), ctrl.updateRegularizeStatus);

module.exports = router;
