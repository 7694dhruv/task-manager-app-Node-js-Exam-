const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

exports.register = async (req, res) => {
    const { username, password, role } = req.body;

    try {
        const user = await User.create({ username, password, role });
        const token = generateToken(user._id, user.role);
        res.cookie('token', token, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
        res.redirect('/tasks');
    } catch (err) {
        console.error(err);
        res.redirect('/register');
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (user && (await user.matchPassword(password))) {
            const token = generateToken(user._id, user.role);
            res.cookie('token', token, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
            res.redirect('/tasks');
        } else {
            res.redirect('/login'); 
        }
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.logout = (req, res) => {
    res.cookie('token', '', { expires: new Date(0) });
    res.redirect('/login');
};


exports.getLogin = (req, res) => res.render('login');
exports.getRegister = (req, res) => res.render('register');
