const express = require('express');
const router = express.Router();
const { getMenus, getAllMenuRights, updateMenuRights } = require('../controllers/menu.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.get('/', authenticate, getMenus);
router.get('/all', authenticate, authorize('admin'), getAllMenuRights);
router.put('/rights', authenticate, authorize('admin'), updateMenuRights);

module.exports = router;
