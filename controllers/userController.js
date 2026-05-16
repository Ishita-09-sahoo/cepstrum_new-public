const user = require('../models/user.model');
const XLSX = require('xlsx');

/**
 * Register a new user (Admin only - should be called via admin endpoint)
 */
const registerUser = async (req, res) => {
  try {
    const { rollno, email, name, dept, year, role, password } = req.body;

    // Validate required fields
    if (!rollno || !email || !name || !dept || !year) {
      return res.status(400).json({ 
        success: false,
        message: 'Missing required fields: rollno, email, name, dept, year' 
      });
    }

    const existingUser = await user.findOne({ 
      $or: [{ email: email.toLowerCase() }, { rollno }] 
    });

    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: 'User with this email or roll number already exists' 
      });
    }

    const newUser = await user.create({ 
      rollno, 
      email: email.toLowerCase(), 
      name,
      dept, 
      year, 
      role: role || 'user', 
      password: password || 'TempPassword123!' // Temporary password
    });

    res.status(201).json({ 
      success: true,
      message: 'User registered successfully', 
      user: {
        id: newUser._id,
        rollno: newUser.rollno,
        email: newUser.email,
        name: newUser.name,
        dept: newUser.dept,
        year: newUser.year,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Register user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

/**
 * Legacy login - not needed for Azure AD but kept for compatibility
 */
const loginUser = async (req, res) => {
  try {
    return res.status(400).json({ 
      success: false,
      message: 'Please use Azure AD login. Go to /api/auth/login' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

/**
 * Get current authenticated user information
 */
const getCurrentUser = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ 
        success: false,
        message: 'Not authenticated' 
      });
    }

    const userDetails = await user.findById(req.user.id).select('-password');

    if (!userDetails) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    res.json({
      success: true,
      message: 'User info retrieved successfully',
      user: {
        id: userDetails._id,
        email: userDetails.email,
        name: userDetails.name,
        rollno: userDetails.rollno,
        dept: userDetails.dept,
        year: userDetails.year,
        role: userDetails.role,
        azureId: userDetails.azureId,
        isActive: userDetails.isActive,
        lastLogin: userDetails.lastLogin
      }
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};


/**
 * Admin endpoint - accessible only by admin role
 */
const adminEndpoint = async (req, res) => {
  try {
    const totalUsers = await user.countDocuments();
    const adminCount = await user.countDocuments({ role: 'admin' });
    const acadRepCount = await user.countDocuments({ role: 'acad_rep' });
    const userCount = await user.countDocuments({ role: 'user' });

    res.json({
      success: true,
      message: 'Welcome to the admin panel!',
      user: req.user,
      stats: {
        totalUsers,
        adminCount,
        acadRepCount,
        userCount
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Admin endpoint error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

/**
 * Academic Representative endpoint
 */
const representativeEndpoint = async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Welcome to the academic representative panel!',
      user: req.user,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Representative endpoint error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};


// Bulk import users from Excel (Admin only)
const bulkImportUsers = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        message: 'Please upload an Excel file (.xlsx or .xls)' 
      });
    }

    // Read the uploaded Excel file
    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Excel file is empty or has no data' 
      });
    }

    // Expected columns: rollno, email, name, dept, year, role (optional)
    const requiredColumns = ['rollno', 'email', 'name', 'dept', 'year'];
    const missingColumns = requiredColumns.filter(col => 
      !data[0].hasOwnProperty(col)
    );

    if (missingColumns.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required columns: ${missingColumns.join(', ')}`,
        requiredColumns: ['rollno', 'email', 'name', 'dept', 'year'],
        optionalColumns: ['role']
      });
    }

    // Validate department values
    const validDepts = [
      'CSE', 'ECE', 'EEE', 'ME', 'CE', 'Design', 
      'BSBE', 'MnC', 'EP', 'Chemical', 'CST'
    ];

    // Validate role values
    const validRoles = ['admin', 'user', 'acad_rep'];

    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    // Process each row
    for (let i = 0; i < data.length; i++) {
      try {
        const row = data[i];
        
        // Validate required fields
        if (!row.rollno || !row.email || !row.name || !row.dept || !row.year) {
          errors.push(`Row ${i + 2}: Missing required fields`);
          errorCount++;
          continue;
        }

        // Validate department
        if (!validDepts.includes(row.dept)) {
          errors.push(`Row ${i + 2}: Invalid dept '${row.dept}'. Valid depts: ${validDepts.join(', ')}`);
          errorCount++;
          continue;
        }

        // Validate year
        if (row.year < 1 || row.year > 5) {
          errors.push(`Row ${i + 2}: Year must be between 1 and 5`);
          errorCount++;
          continue;
        }

        // Validate role if provided
        if (row.role && !validRoles.includes(row.role)) {
          errors.push(`Row ${i + 2}: Invalid role '${row.role}'. Valid roles: ${validRoles.join(', ')}`);
          errorCount++;
          continue;
        }

        // Check if user already exists
        const existingUser = await user.findOne({ 
          $or: [
            { rollno: row.rollno },
            { email: row.email.toLowerCase() }
          ]
        });

        if (existingUser) {
          errors.push(`Row ${i + 2}: User with rollno '${row.rollno}' or email '${row.email}' already exists`);
          errorCount++;
          continue;
        }

        // Create new user
        const newUser = new user({
          rollno: row.rollno.toString().trim(),
          email: row.email.trim().toLowerCase(),
          name: row.name.trim(),
          dept: row.dept.trim(),
          year: parseInt(row.year),
          role: row.role ? row.role.trim() : 'user',
          password: 'TempPassword123!' // Temporary password - user should change on first login
        });

        await newUser.save();
        successCount++;

      } catch (error) {
        errors.push(`Row ${i + 2}: ${error.message}`);
        errorCount++;
      }
    }

    // Clean up uploaded file
    const fs = require('fs');
    if (req.file && req.file.path) {
      fs.unlinkSync(req.file.path);
    }

    res.json({
      success: true,
      message: `Import completed: ${successCount} users imported successfully`,
      summary: {
        totalRows: data.length,
        successCount,
        errorCount
      },
      errors: errors.length > 0 ? errors : undefined
    });

  } catch (error) {
    console.error('Bulk import error:', error);
    
    // Clean up uploaded file on error
    const fs = require('fs');
    if (req.file && req.file.path) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Admin function to delete any user
const adminDeleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Check if user exists
    const userToDelete = await user.findById(userId);
    if (!userToDelete) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    // Prevent deleting the last admin user
    if (userToDelete.role === 'admin') {
      const adminCount = await user.countDocuments({ role: 'admin' });
      if (adminCount <= 1) {
        return res.status(400).json({ 
          success: false,
          message: 'Cannot delete the last admin user' 
        });
      }
    }

    // Delete the user
    await user.findByIdAndDelete(userId);

    res.json({
      success: true,
      message: `User ${userToDelete.email} deleted successfully`,
      deletedUser: {
        id: userToDelete._id,
        email: userToDelete.email,
        rollno: userToDelete.rollno,
        role: userToDelete.role
      }
    });

  } catch (error) {
    console.error('Admin delete user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Admin function to update any user data
const adminUpdateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { rollno, email, name, year, dept, role, isActive } = req.body;

    // Check if user exists
    const userToUpdate = await user.findById(userId);
    if (!userToUpdate) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    // Validate dept if provided
    if (dept) {
      const validDepts = [
        'CSE', 'ECE', 'EEE', 'ME', 'CE', 'Design', 
        'BSBE', 'MnC', 'EP', 'Chemical', 'CST'
      ];
      if (!validDepts.includes(dept)) {
        return res.status(400).json({ 
          success: false,
          message: `Invalid dept. Valid depts: ${validDepts.join(', ')}` 
        });
      }
    }

    // Validate year if provided
    if (year && (year < 1 || year > 5)) {
      return res.status(400).json({ 
        success: false,
        message: 'Year must be between 1 and 5' 
      });
    }

    // Validate role if provided
    if (role) {
      const validRoles = ['admin', 'user', 'acad_rep'];
      if (!validRoles.includes(role)) {
        return res.status(400).json({ 
          success: false,
          message: `Invalid role. Valid roles: ${validRoles.join(', ')}` 
        });
      }

      // Prevent removing the last admin
      if (userToUpdate.role === 'admin' && role !== 'admin') {
        const adminCount = await user.countDocuments({ role: 'admin' });
        if (adminCount <= 1) {
          return res.status(400).json({ 
            success: false,
            message: 'Cannot remove admin role from the last admin user' 
          });
        }
      }
    }

    // Check for duplicate rollno if rollno is being updated
    if (rollno && rollno !== userToUpdate.rollno) {
      const existingUserWithRollno = await user.findOne({ rollno, _id: { $ne: userId } });
      if (existingUserWithRollno) {
        return res.status(400).json({ 
          success: false,
          message: `Roll number ${rollno} is already taken by another user` 
        });
      }
    }

    // Check for duplicate email if email is being updated
    if (email && email !== userToUpdate.email) {
      const existingUserWithEmail = await user.findOne({ 
        email: email.toLowerCase(), 
        _id: { $ne: userId } 
      });
      if (existingUserWithEmail) {
        return res.status(400).json({ 
          success: false,
          message: `Email ${email} is already taken by another user` 
        });
      }
    }

    // Prepare update object
    const updateData = {};
    if (rollno !== undefined) updateData.rollno = rollno.trim();
    if (email !== undefined) updateData.email = email.trim().toLowerCase();
    if (name !== undefined) updateData.name = name.trim();
    if (year !== undefined) updateData.year = parseInt(year);
    if (dept !== undefined) updateData.dept = dept.trim();
    if (role !== undefined) updateData.role = role.trim();
    if (isActive !== undefined) updateData.isActive = isActive;

    // Update the user
    const updatedUser = await user.findByIdAndUpdate(
      userId, 
      updateData, 
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      message: `User ${updatedUser.email} updated successfully`,
      user: updatedUser
    });

  } catch (error) {
    console.error('Admin update user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Admin function to get user by ID
const adminGetUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const foundUser = await user.findById(userId).select('-password');
    if (!foundUser) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    res.json({
      success: true,
      message: 'User retrieved successfully',
      user: foundUser
    });

  } catch (error) {
    console.error('Admin get user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await user.find().select('-password').sort({ createdAt: -1 });

    res.json({
      success: true,
      message: 'Users retrieved successfully',
      count: users.length,
      users
    });

  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

module.exports = { 
  registerUser, 
  loginUser, 
  getCurrentUser, 
  adminEndpoint, 
  representativeEndpoint,
  bulkImportUsers,
  adminDeleteUser,
  adminUpdateUser,
  adminGetUser,
  getAllUsers
};
