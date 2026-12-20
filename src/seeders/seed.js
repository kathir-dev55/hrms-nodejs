require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Role = require('../models/Role');
const MenuRight = require('../models/MenuRight');
const { ALL_MENUS, EXECUTIVE_DEFAULT_MENUS } = require('../config/constants');

const seedData = async () => {
  try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Role.deleteMany({});
    await MenuRight.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Roles
    await Role.insertMany([
      {
        role: 'Admin',
        description: 'Full system access',
        permissions: ['read', 'write', 'delete', 'manage_users', 'manage_menus']
      },
      {
        role: 'Executive',
        description: 'Limited access for employees',
        permissions: ['read', 'write']
      }
    ]);
    console.log('✅ Roles created');

    // Create Menu Rights
    await MenuRight.insertMany([
      { role: 'Admin', menus: ALL_MENUS },
      { role: 'Executive', menus: EXECUTIVE_DEFAULT_MENUS }
    ]);
    console.log('✅ Menu rights created');

    // Create Users
    await User.create([
      {
        name: 'Admin User',
        email: 'admin@hrms.com',
        employeeId: 'EMP001',
        password: 'Admin@123',
        role: 'admin'
      },
      {
        name: 'Executive User',
        email: 'executive@hrms.com',
        employeeId: 'EMP002',
        password: 'Executive@123',
        role: 'executive'
      }
    ]);
    console.log('✅ Users created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('📋 Test Credentials:');
    console.log('   Admin    → admin@hrms.com     / Admin@123');
    console.log('   Executive→ executive@hrms.com / Executive@123\n');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
};

seedData();
