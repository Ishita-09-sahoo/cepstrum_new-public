const express = require('express');
const router = express.Router();

const { 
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
} = require('../controllers/userController');
const { auth } = require('../middlewares/authMiddleware');
const { checkRole, checkRepresentativeAccess } = require('../middlewares/roleMiddleware');

// User registration (admin only)
router.post('/register', auth, checkRole('admin'), registerUser);

// Legacy login (disabled - use Azure AD)
router.post('/login', loginUser);

// Get current user info
router.get('/me', auth, getCurrentUser);

// Role-specific endpoints
router.get('/admin', auth, checkRole('admin'), adminEndpoint);
router.get('/representative', auth, checkRepresentativeAccess, representativeEndpoint);

// Admin-only user management
router.get('/', auth, checkRole('admin'), getAllUsers);
router.get('/:userId', auth, checkRole('admin'), adminGetUser);
router.put('/:userId', auth, checkRole('admin'), adminUpdateUser);
router.delete('/:userId', auth, checkRole('admin'), adminDeleteUser);
router.post('/import', auth, checkRole('admin'), bulkImportUsers);

module.exports = router;