const express = require('express');
const router = express.Router();
const { 
    azureLogin, 
    azureRedirect, 
    logout, 
    checkAuth 
} = require('../controllers/authController');
const { auth } = require('../middlewares/authMiddleware');

// Azure AD authentication routes
router.get('/login', azureLogin);
router.get('/redirect', azureRedirect);
router.post('/logout', auth, logout);
router.get('/check', checkAuth);

module.exports = router;
