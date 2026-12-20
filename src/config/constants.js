module.exports = {
  ROLES: {
    ADMIN: 'admin',
    EXECUTIVE: 'executive'
  },
  ALL_MENUS: [
    'Dashboard',
    'Employee Creation',
    'Leave',
    'On Duty',
    'Comp-Off',
    'Permission',
    'Overtime',
    'Attendance View',
    'Regularize Attendance'
  ],
  EXECUTIVE_DEFAULT_MENUS: [
    'Dashboard',
    'Employee Creation',
    'Leave',
    'Attendance View'
  ],
  PASSWORD_RESET_EXPIRE_HOURS: 1,
  BCRYPT_SALT_ROUNDS: parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12
};
