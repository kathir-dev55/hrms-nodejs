const { body } = require('express-validator');
const employeeService = require('../services/employee.service');
const { sendSuccess, sendCreated, asyncHandler } = require('../utils/response.utils');

const createValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('employeeId').trim().notEmpty().withMessage('Employee ID is required'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('designation').trim().notEmpty().withMessage('Designation is required'),
  body('dateOfJoining').isDate().withMessage('Valid date of joining is required')
];

const getAll = asyncHandler(async (req, res) => {
  const result = await employeeService.getAll(req.query);
  return sendSuccess(res, result, 'Employees retrieved');
});

const getById = asyncHandler(async (req, res) => {
  const emp = await employeeService.getById(req.params.id);
  return sendSuccess(res, { employee: emp }, 'Employee retrieved');
});

const getMe = asyncHandler(async (req, res) => {
  const emp = await employeeService.getByUserId(req.user._id);
  console.log(emp);
  return sendSuccess(res, { employee: emp }, 'Profile retrieved');
});

const create = asyncHandler(async (req, res) => {
 
  const emp = await employeeService.create({ ...req.body, userId: req.body.userId || null });
  return sendCreated(res, { employee: emp }, 'Employee created');
});

const update = asyncHandler(async (req, res) => {
  const emp = await employeeService.update(req.params.id, req.body);
  return sendSuccess(res, { employee: emp }, 'Employee updated');
});

const remove = asyncHandler(async (req, res) => {
  await employeeService.delete(req.params.id);
  return sendSuccess(res, null, 'Employee deactivated');
});

const getDepartments = asyncHandler(async (req, res) => {
  const depts = await employeeService.getDepartments();
  return sendSuccess(res, { departments: depts }, 'Departments retrieved');
});

module.exports = { createValidation, getAll, getById, getMe, create, update, remove, getDepartments };
