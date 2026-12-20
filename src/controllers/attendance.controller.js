const { body } = require('express-validator');
const attendanceService = require('../services/attendance.service');
const { sendSuccess, sendCreated, sendError, asyncHandler } = require('../utils/response.utils');

const regularizeValidation = [
  body('date').isDate().withMessage('Date is required'),
  body('requestedCheckIn').notEmpty().withMessage('Check-in time is required'),
  body('requestedCheckOut').notEmpty().withMessage('Check-out time is required'),
  body('reason').trim().notEmpty().withMessage('Reason is required')
];

const getMyAttendance = asyncHandler(async (req, res) => {
  const records = await attendanceService.getMyAttendance(req.user._id, req.query);
  return sendSuccess(res, { records }, 'Attendance retrieved');
});

const getAllAttendance = asyncHandler(async (req, res) => {
  const records = await attendanceService.getAllAttendance(req.query);
  return sendSuccess(res, { records }, 'All attendance retrieved');
});

const checkIn = asyncHandler(async (req, res) => {
  const record = await attendanceService.checkIn(req.user._id, req.user);
  return sendSuccess(res, { record }, 'Check-in recorded');
});

const checkOut = asyncHandler(async (req, res) => {
  const record = await attendanceService.checkOut(req.user._id);
  return sendSuccess(res, { record }, 'Check-out recorded');
});

const applyRegularize = asyncHandler(async (req, res) => {
  const record = await attendanceService.applyRegularize(req.user._id, req.user, req.body);
  return sendCreated(res, { record }, 'Regularization request submitted');
});

const getMyRegularize = asyncHandler(async (req, res) => {
  const records = await attendanceService.getMyRegularize(req.user._id);
  return sendSuccess(res, { records }, 'Regularization requests retrieved');
});

const getAllRegularize = asyncHandler(async (req, res) => {
  const records = await attendanceService.getAllRegularize(req.query);
  return sendSuccess(res, { records }, 'All regularization requests retrieved');
});

const updateRegularizeStatus = asyncHandler(async (req, res) => {
  const { status, remarks } = req.body;
  if (!['Approved', 'Rejected'].includes(status)) {
    return sendError(res, 'Status must be Approved or Rejected', 400);
  }
  const record = await attendanceService.updateRegularizeStatus(req.params.id, req.user._id, status, remarks);
  return sendSuccess(res, { record }, `Regularization ${status.toLowerCase()}`);
});

module.exports = {
  regularizeValidation,
  getMyAttendance, getAllAttendance, checkIn, checkOut,
  applyRegularize, getMyRegularize, getAllRegularize, updateRegularizeStatus
};
