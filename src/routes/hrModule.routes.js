const express = require('express');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize }    = require('../middleware/role.middleware');
const ctrl = require('../controllers/hrModule.controller');

const makeRouter = (handler) => {
  const router = express.Router();
  router.get('/all',        authenticate, authorize('admin'), handler.getAll);
  router.get('/',           authenticate, handler.getMy);
  router.get('/:id',        authenticate, handler.getById);
  router.post('/',          authenticate, handler.apply);
  router.put('/:id/status', authenticate, authorize('admin'), handler.updateStatus);
  router.delete('/:id',     authenticate, handler.cancel);
  return router;
};

module.exports = {
  onDutyRouter:     makeRouter(ctrl.onDuty),
  compOffRouter:    makeRouter(ctrl.compOff),
  permissionRouter: makeRouter(ctrl.permission),
  overtimeRouter:   makeRouter(ctrl.overtime)
};
