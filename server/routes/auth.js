const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// In-memory OTP store for mock authentication
const otps = new Map();

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
        expiresIn: '30d',
    });
};

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { mobile, name } = req.body;
        if (!mobile) return res.status(400).json({ message: 'Mobile is required' });

        // Direct login: Find or create user immediately
        let user = await User.findOne({ mobile });
        if (!user) {
            user = await User.create({
                name: name || 'User',
                mobile,
                role: 'customer'
            });
        }

        // Generate Token
        const token = generateToken(user._id);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            mobile: user.mobile,
            role: user.role,
            token
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to login' });
    }
});

// POST /api/auth/send-otp
router.post('/send-otp', async (req, res) => {
    try {
        const { mobile, name } = req.body;
        if (!mobile) return res.status(400).json({ message: 'Mobile is required' });

        // Generate mock 6-digit OTP
        const otp = '123456'; // Fixed for testing, or could be random
        otps.set(mobile, otp);
        
        console.log(`[Earthy Basket Backend] Generated OTP for ${mobile}:`, otp);

        res.status(200).json({ message: 'OTP sent successfully', mobile });
    } catch (error) {
        res.status(500).json({ message: 'Failed to send OTP' });
    }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
    try {
        const { mobile, otp, name } = req.body;
        if (!mobile || !otp) return res.status(400).json({ message: 'Mobile and OTP are required' });

        const storedOtp = otps.get(mobile);
        
        if (storedOtp !== otp) {
            // Also accept a universal fixed OTP for testing
            if (otp !== '123456') {
                return res.status(400).json({ message: 'Invalid OTP' });
            }
        }

        // OTP verified. Find or create user
        let user = await User.findOne({ mobile });
        if (!user) {
            user = await User.create({
                name: name || 'User',
                mobile,
                role: 'customer'
            });
        }

        // Generate Token
        const token = generateToken(user._id);
        
        // Remove OTP from map
        otps.delete(mobile);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            mobile: user.mobile,
            role: user.role,
            token
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to verify OTP' });
    }
});

// GET /api/auth/profile
router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                mobile: user.mobile,
                role: user.role
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
