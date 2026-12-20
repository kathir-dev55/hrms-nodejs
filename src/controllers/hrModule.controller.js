const { sendSuccess, sendCreated, sendError, asyncHandler } = require('../utils/response.utils');
const createHrModuleService = require('../services/hrModule.service');
const OnDuty     = require('../models/OnDuty');
const CompOff    = require('../models/CompOff');
const Permission = require('../models/Permission');
const Overtime   = require('../models/Overtime');

const onDutyService     = createHrModuleService(OnDuty);
const compOffService    = createHrModuleService(CompOff);
const permissionService = createHrModuleService(Permission);
const overtimeService   = createHrModuleService(Overtime);

const makeController = (service) => ({
  apply: asyncHandler(async (req, res) => {
    const doc = await service.apply(req.user._id, req.user, req.body);
    return sendCreated(res, { record: doc }, 'Request submitted successfully');
  }),

  getMy: asyncHandler(async (req, res) => {
    const records = await service.getMy(req.user._id, req.query);
    return sendSuccess(res, { records }, 'Records retrieved');
  }),

  getAll: asyncHandler(async (req, res) => {
    const records = await service.getAll(req.query);
    return sendSuccess(res, { records }, 'All records retrieved');
  }),

  getById: asyncHandler(async (req, res) => {
    const record = await service.getById(req.params.id);
    return sendSuccess(res, { record }, 'Record retrieved');
  }),

  updateStatus: asyncHandler(async (req, res) => {
    const { status, remarks } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return sendError(res, 'Status must be Approved or Rejected', 400);
    }
    const record = await service.updateStatus(req.params.id, req.user._id, status, remarks);
    return sendSuccess(res, { record }, `Request ${status.toLowerCase()}`);
  }),

  cancel: asyncHandler(async (req, res) => {
    await service.cancel(req.params.id, req.user._id);
    return sendSuccess(res, null, 'Request cancelled');
  })
});

module.exports = {
  onDuty:     makeController(onDutyService),
  compOff:    makeController(compOffService),
  permission: makeController(permissionService),
  overtime:   makeController(overtimeService)
};
