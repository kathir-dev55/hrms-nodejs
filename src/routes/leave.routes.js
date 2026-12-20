const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/leave.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize }    = require('../middleware/role.middleware');
const { validate }     = require('../middleware/validate.middleware');

router.get('/all',         authenticate, authorize('admin'), ctrl.getAll);
router.get('/',            authenticate, ctrl.getMyLeaves);
router.post('/',           authenticate, ctrl.applyValidation, validate, ctrl.apply);
router.put('/:id/status',  authenticate, authorize('admin'), ctrl.updateStatus);
router.delete('/:id',      authenticate, ctrl.cancel);

module.exports = router;
