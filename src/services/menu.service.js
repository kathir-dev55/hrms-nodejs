const MenuRight = require('../models/MenuRight');
const { ALL_MENUS, ROLES } = require('../config/constants');

class MenuService {
  async getMenusForRole(role) {
    if (role === ROLES.ADMIN) {
      return ALL_MENUS;
    }

    const menuRight = await MenuRight.findOne({ role: role.charAt(0).toUpperCase() + role.slice(1) });
    if (!menuRight) {
      return ['Dashboard'];
    }
    return menuRight.menus;
  }

  async getAllMenuRights() {
    return MenuRight.find({}).sort({ role: 1 });
  }

  async updateMenuRights(role, menus) {
    const updated = await MenuRight.findOneAndUpdate(
      { role },
      { role, menus },
      { upsert: true, new: true, runValidators: true }
    );
    return updated;
  }

}

module.exports = new MenuService();
