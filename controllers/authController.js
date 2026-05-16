const { msalInstance, REDIRECT_URI, SCOPES } = require('../config/azureConfig');
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

/**
 * Generate JWT token for user
 */
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id.toString(),
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '7d' // Token expires in 7 days
        }
    );
};

/**
 * Initiate Azure AD login
 * Redirects user to Microsoft login page
 */
const azureLogin = async (req, res) => {
    try {
        // Generate authorization URL
        const authCodeUrlParameters = {
            scopes: SCOPES,
            redirectUri: REDIRECT_URI,
            prompt: 'select_account', // Force account selection screen
        };

        const authUrl = await msalInstance.getAuthCodeUrl(authCodeUrlParameters);
        
        res.json({ 
            success: true,
            authUrl: authUrl 
        });
    } catch (error) {
        console.error('Azure login error:', error);
        res.status(500).json({ 
            success: false,
            message: 'Failed to initiate Azure login',
            error: error.message 
        });
    }
};

/**
 * Handle Azure AD redirect callback
 * Exchanges authorization code for tokens and returns JWT
 */
const azureRedirect = async (req, res) => {
    try {
        const { code } = req.query;

        if (!code) {
            return res.status(400).json({ 
                success: false,
                message: 'Authorization code not found' 
            });
        }

        // Exchange code for tokens
        const tokenRequest = {
            code: code,
            scopes: SCOPES,
            redirectUri: REDIRECT_URI,
        };

        const response = await msalInstance.acquireTokenByCode(tokenRequest);
        
        // Extract user information from token
        const azureId = response.uniqueId || response.account.homeAccountId;
        const email = response.account.username;
        const name = response.account.name || email.split('@')[0];

        // Check if user exists in database
        let user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            // User not found - only registered users can login
            return res.redirect(
                `${process.env.CLIENT_URL}/login?error=unauthorized&message=User not registered. Please contact admin.`
            );
        }

        // Update Azure ID if not set
        if (!user.azureId) {
            user.azureId = azureId;
            await user.save();
        }

        // Update last login
        await user.updateLastLogin();

        // Generate JWT token
        const token = generateToken(user);

        // Redirect to frontend with token and role
        const redirectPath = user.role === 'admin' ? '/admin' : 
                           user.role === 'acad_rep' ? '/acad_rep' : 
                           '/dashboard';

        res.redirect(
            `${process.env.CLIENT_URL}${redirectPath}?token=${token}`
        );

    } catch (error) {
        console.error('Azure redirect error:', error);
        res.redirect(
            `${process.env.CLIENT_URL}/login?error=auth_failed&message=${encodeURIComponent(error.message)}`
        );
    }
};

/**
 * Logout user - with JWT, just inform client to remove token
 */
const logout = async (req, res) => {
    try {
        // With JWT, logout is handled client-side by removing the token
        // Server can optionally add token to blacklist here if needed
        res.json({ 
            success: true,
            message: 'Logged out successfully. Please remove your token.' 
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

/**
 * Check authentication status
 * Returns current user info if JWT is valid
 */
const checkAuth = async (req, res) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ 
                success: false,
                authenticated: false,
                message: 'No token provided' 
            });
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ 
                success: false,
                authenticated: false,
                message: 'Invalid or expired token' 
            });
        }

        // Fetch user from database
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({ 
                success: false,
                authenticated: false,
                message: 'User not found' 
            });
        }

        if (!user.isActive) {
            return res.status(403).json({ 
                success: false,
                authenticated: false,
                message: 'Account is inactive' 
            });
        }

        res.json({ 
            success: true,
            authenticated: true,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                rollno: user.rollno,
                dept: user.dept,
                year: user.year,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Check auth error:', error);
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

module.exports = {
    azureLogin,
    azureRedirect,
    logout,
    checkAuth
};
