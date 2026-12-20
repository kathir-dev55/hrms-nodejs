const menuService = require('../services/menu.service');
const { sendSuccess, asyncHandler, sendError } = require('../utils/response.utils');

const getMenus = asyncHandler(async (req, res) => {
  console.log(req.user);
  const menus = await menuService.getMenusForRole(req.user.role);
  return sendSuccess(res, { menus, role: req.user.role }, 'Menus retrieved');
});

const getAllMenuRights = asyncHandler(async (req, res) => {
  const menuRights = await menuService.getAllMenuRights();
  return sendSuccess(res, { menuRights }, 'All menu rights retrieved');
});

const updateMenuRights = asyncHandler(async (req, res) => {
   if (!req.body || Object.keys(req.body).length === 0) {
    return sendError(res, 'Request body is empty', 400);
  }
  const { role, menus } = req.body;
  console.log(req.body);
  
  const updated = await menuService.updateMenuRights(role, menus);
  return sendSuccess(res, { menuRight: updated }, 'Menu rights updated');
});



module.exports = { getMenus, getAllMenuRights, updateMenuRights };
