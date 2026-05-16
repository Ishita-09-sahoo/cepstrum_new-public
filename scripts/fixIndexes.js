require('dotenv').config();
const mongoose = require('mongoose');

async function fixIndexes() {
  try {
    console.log('\n=== Fixing Database Indexes ===\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    const collection = db.collection('users');

    // Get all indexes
    const indexes = await collection.indexes();
    console.log('Current indexes:', indexes.map(i => i.name));

    // Drop the old 'roll_1' index if it exists
    try {
      await collection.dropIndex('roll_1');
      console.log('✅ Dropped old "roll_1" index');
    } catch (error) {
      if (error.code === 27 || error.codeName === 'IndexNotFound') {
        console.log('⏭️  Index "roll_1" does not exist, skipping');
      } else {
        throw error;
      }
    }

    // Ensure correct index on 'rollno' exists
    await collection.createIndex({ rollno: 1 }, { unique: true });
    console.log('✅ Created "rollno_1" index');

    console.log('\n=== Index Fix Complete ===\n');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
fixIndexes();
