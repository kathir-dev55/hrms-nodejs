const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/employee.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize }    = require('../middleware/role.middleware');
const { validate }     = require('../middleware/validate.middleware');

router.get('/me',          authenticate, ctrl.getMe);
router.get('/departments', authenticate, ctrl.getDepartments);
router.get('/',            authenticate, ctrl.getAll);
router.get('/:id',         authenticate, ctrl.getById);
router.post('/',           authenticate, authorize('admin'), ctrl.createValidation, validate, ctrl.create);
router.put('/:id',         authenticate, authorize('admin'), ctrl.update);
router.delete('/:id',      authenticate, authorize('admin'), ctrl.remove);

module.exports = router;
