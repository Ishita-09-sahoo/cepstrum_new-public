const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

/**
 * Authentication middleware
 * Checks if user is authenticated via JWT token
 */
async function auth(req, res, next) {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                authenticated: false,
                message: 'No token provided. Please login.'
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
                message: 'Invalid or expired token. Please login again.'
            });
        }

        // Verify user still exists in database and is active
        const user = await User.findById(decoded.id).select('-password');
        
        if (!user) {
            return res.status(401).json({
                success: false,
                authenticated: false,
                message: 'User not found. Please login again.'
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                authenticated: false,
                message: 'Account is inactive. Please contact administrator.'
            });
        }

        // Attach user to request object
        req.user = {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            rollno: user.rollno,
            dept: user.dept,
            year: user.year,
            role: user.role,
            azureId: user.azureId
        };

        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(500).json({
            success: false,
            message: 'Authentication error',
            error: error.message
        });
    }
}

/**
 * Optional authentication middleware
 * Attaches user if authenticated, but doesn't block if not
 */
async function optionalAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                const user = await User.findById(decoded.id).select('-password');
                
                if (user && user.isActive) {
                    req.user = {
                        id: user._id.toString(),
                        email: user.email,
                        name: user.name,
                        rollno: user.rollno,
                        dept: user.dept,
                        year: user.year,
                        role: user.role,
                        azureId: user.azureId
                    };
                }
            } catch (err) {
                // Invalid token, but that's okay for optional auth
            }
        }
        next();
    } catch (error) {
        console.error('Optional auth middleware error:', error);
        next();
    }
}

module.exports = { auth, optionalAuth };
