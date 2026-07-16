const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../Models/User');

// Register a new user
const registerUser = async (req, res) => {
    
    try{
        const { username, email, password } = req.body;
        const errors = [];

        if (!username || username.trim() === '') {
            errors.push({ message: 'Please fill in all fields' });
        }

        if (!email || email.trim() === '') {
            errors.push({ message: 'Please fill in all fields' });
        }

        if (!password || password.trim() === '') {
            errors.push({message: 'Password must at least be 8 characters'});
        }

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            email,
            password: hashedPassword,
            username,

        })

        res.status(201).json({
            id: user._id,
            email: user.email,
            username: user.username,
            token: generateToken(user._id)
        })
    } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Server error' });
        }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const errors = {};

        if (!email || email.trim() === '') {
            errors.email = 'Email is required';
        }

        if (!password || password.trim() === '') {
            errors.password = 'Password is required';
        }

        if (Object.keys(errors).length > 0) {
            return res.status(400).json({ errors });
        }

        const user = await User.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({
                message: 'Invalid Credentials',
            });
        }

        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id),
        });
    } catch (err) {
        console.error('login error:', err);
        res.status(500).json({ message: 'Server error logging in' });
    }
};

const getMe = async (req, res) => {
    try {
        res.json(req.user);
    } catch (err) {
        console.error('getMe error:', err);
        res.status(500).json({ message: 'Server error retrieving user' });
    }
}

module.exports = {
    registerUser,
    login,
    getMe,
};