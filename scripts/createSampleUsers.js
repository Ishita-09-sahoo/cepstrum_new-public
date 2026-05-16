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

async function createSampleUsers() {
  try {
    console.log('\n=== Creating Sample Users ===\n');

    // Sample users - Update emails to match your Azure AD users
    const sampleUsers = [
      {
        name: "Arunika N",
        email: "n.arunika@iitg.ac.in", // Academic Representative
        rollno: "220101001",
        dept: "CSE",
        year: 3,
        role: "acad_rep",
        isActive: true
      },
      {
        name: "Spirit User",
        email: "spirit@iitg.ac.in", // Regular User
        rollno: "220101002",
        dept: "CSE",
        year: 2,
        role: "user",
        isActive: true
      }
    ];

    console.log('Creating users...\n');

    let successCount = 0;
    let skipCount = 0;

    for (const userData of sampleUsers) {
      try {
        // Check if user already exists
        const existing = await User.findOne({ 
          $or: [
            { email: userData.email },
            { rollno: userData.rollno }
          ]
        });

        if (existing) {
          console.log(`⏭️  Skipped: ${userData.name} (${userData.email}) - already exists`);
          skipCount++;
          continue;
        }

        // Create user
        const newUser = await User.create(userData);
        console.log(`✅ Created: ${newUser.name} (${newUser.role}) - ${newUser.email}`);
        successCount++;

      } catch (error) {
        console.log(`❌ Failed: ${userData.name} - ${error.message}`);
      }
    }

    console.log('\n=== Summary ===');
    console.log(`✅ Created: ${successCount} users`);
    console.log(`⏭️  Skipped: ${skipCount} users (already exist)`);
    console.log(`Total: ${sampleUsers.length} users processed\n`);

    console.log('⚠️  IMPORTANT: Update the email addresses in this script to match your Azure AD users!\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
createSampleUsers();
