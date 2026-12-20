const express = require('express');
const router  = express.Router();
const { onDutyRouter, compOffRouter, permissionRouter, overtimeRouter } = require('./hrModule.routes');

router.use('/auth',       require('./auth.routes'));
router.use('/menu',       require('./menu.routes'));
router.use('/employees',  require('./employee.routes'));
router.use('/leave',      require('./leave.routes'));
router.use('/on-duty',    onDutyRouter);
router.use('/comp-off',   compOffRouter);
router.use('/permission', permissionRouter);
router.use('/overtime',   overtimeRouter);
router.use('/attendance', require('./attendance.routes'));

module.exports = router;
