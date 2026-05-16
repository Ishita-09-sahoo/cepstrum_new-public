const mongoose=require('mongoose')
const bcrypt=require('bcryptjs')

const userSchema=new mongoose.Schema({
    // Azure AD identifier
    azureId: {
        type: String,
        unique: true,
        sparse: true, // Allows null values while maintaining uniqueness
        trim: true
    },

    // User's full name
    name: {
        type: String,
        required: true,
        trim: true
    },

    // Roll number (unique identifier for students)
    rollno: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },

    // Email address
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true
    },

    // Department (formerly branch)
    dept: {
        type: String,
        required: true,
        enum: [
            'CSE',
            'ECE',
            'EEE',
            'ME',
            'CE',
            'Design',
            'BSBE',
            'MnC',
            'EP',
            'Chemical',
            'CST'
        ]
    },

    // Year of study
    year: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    // User role for access control
    role: {
        type: String,
        enum: ['admin', 'user', 'acad_rep'],
        default: 'user',
        required: true
    },

    // Password (optional for Azure AD users)
    password: {
        type: String,
        required: false,
        trim: true,
    },

    // Account status
    isActive: {
        type: Boolean,
        default: true
    },

    // Timestamps
    createdAt: {
        type: Date,
        default: Date.now
    },

    lastLogin: {
        type: Date
    }
}, {
    timestamps: true
}, {
    timestamps: true
})

// Hash password before saving (only if password is modified)
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    // Skip hashing if no password (Azure AD users)
    if (!this.password) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
    if (!this.password) return false;
    return await bcrypt.compare(enteredPassword, this.password);
};

// Update last login timestamp
userSchema.methods.updateLastLogin = async function() {
    this.lastLogin = new Date();
    return this.save();
};

const user = mongoose.model('user', userSchema);

module.exports = user;