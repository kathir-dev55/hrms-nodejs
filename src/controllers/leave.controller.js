const { body } = require('express-validator');
const leaveService = require('../services/leave.service');
const { sendSuccess, sendCreated, asyncHandler } = require('../utils/response.utils');

const applyValidation = [
  body('leaveType').notEmpty().withMessage('Leave type is required').isIn(['Sick Leave','Casual Leave','Annual Leave','Maternity Leave','Paternity Leave','Other']).withMessage('Invalid leave type'),
  body('fromDate').isDate().withMessage('From date is required'),
  body('toDate').isDate().withMessage('To date is required'),
  body('reason').trim().notEmpty().withMessage('Reason is required')
];

const apply = asyncHandler(async (req, res) => {
  const leave = await leaveService.apply(req.user._id, req.user, req.body);
  return sendCreated(res, { leave }, 'Leave applied successfully');
});

const getMyLeaves = asyncHandler(async (req, res) => {
  const leaves = await leaveService.getMyLeaves(req.user._id, req.query);
  return sendSuccess(res, { leaves }, 'Leaves retrieved');
});

const getAll = asyncHandler(async (req, res) => {
  const leaves = await leaveService.getAll(req.query);
  return sendSuccess(res, { leaves }, 'All leaves retrieved');
});

const updateStatus = asyncHandler(async (req, res) => {
  const { status, remarks } = req.body;
  if (!['Approved', 'Rejected'].includes(status)) {
    const { sendError } = require('../utils/response.utils');
    return sendError(res, 'Status must be Approved or Rejected', 400);
  }
  const leave = await leaveService.updateStatus(req.params.id, req.user._id, status, remarks);
  return sendSuccess(res, { leave }, `Leave ${status.toLowerCase()}`);
});

const cancel = asyncHandler(async (req, res) => {
  await leaveService.cancel(req.params.id, req.user._id);
  return sendSuccess(res, null, 'Leave cancelled');
});

module.exports = { applyValidation, apply, getMyLeaves, getAll, updateStatus, cancel };
