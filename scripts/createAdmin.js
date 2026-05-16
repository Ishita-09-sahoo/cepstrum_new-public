require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/user.model');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

async function createAdmin() {
  try {
    console.log('\n=== Creating Initial Admin User ===\n');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('❌ Admin user already exists:');
      console.log(`   Name: ${existingAdmin.name}`);
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Roll No: ${existingAdmin.rollno}`);
      console.log('\nIf you want to create a new admin, please delete the existing one first.');
      process.exit(0);
    }

    // Create admin user
    // IMPORTANT: Change the email to match your Azure AD email
    const admin = await User.create({
      name: "Admin User",
      email: "i.sahoo@iitg.ac.in", // ⚠️ CHANGE THIS TO YOUR AZURE EMAIL
      rollno: "ADMIN001",
      dept: "CSE",
      year: 1,
      role: "admin",
      isActive: true
    });

    console.log('✅ Admin user created successfully!\n');
    console.log('Details:');
    console.log(`   Name: ${admin.name}`);
    console.log(`   Email: ${admin.email}`);
    console.log(`   Roll No: ${admin.rollno}`);
    console.log(`   Department: ${admin.dept}`);
    console.log(`   Role: ${admin.role}`);
    console.log('\n⚠️  IMPORTANT: Make sure the email matches your Azure AD login email!\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error creating admin:', error.message);
    if (error.code === 11000) {
      console.log('\nThis email or roll number already exists in the database.');
    }
    process.exit(1);
  }
}

// Run the script
createAdmin();
