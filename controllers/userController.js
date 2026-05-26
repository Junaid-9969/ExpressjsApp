const jwt = require('jsonwebtoken');

const logger = require('../logger');

const sendOTPEmail = require('../middleware/emailService');
const User = require('../models/User');

/*
GET USERS
*/
exports.getUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.status(200).json({

            success: true,

            count: users.length,

            data: users

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/*
CREATE USER
*/
exports.createUser = async (req, res) => {

    try {

        const user = await User.create(req.body);

        res.status(201).json({

            success: true,

            message: 'User Created Successfully',

            data: user

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/*
UPDATE USER
*/
exports.updateUser = (req, res) => {

    const userId = req.params.id;

    res.json({
        success: true,
        message: `User ${userId} Updated Successfully`
    });

};

/*
DELETE USER
*/
exports.deleteUser = (req, res) => {

    const userId = req.params.id;

    res.json({
        success: true,
        message: `User ${userId} Deleted Successfully`
    });

};
exports.errorRoute = (req, res, next) => {

    const error = new Error('This is a custom error');

    error.statusCode = 500;

    next(error);

};

exports.sessionRoute = (req, res) => {

    req.session.username = 'Junaid';

    req.session.role = 'Admin';

    res.json({
        success: true,
        message: 'Session Created Successfully',
        sessionData: req.session
    });

};
exports.generateToken = (req, res) => {

    const user = {
        id: 101,
        username: 'Junaid',
        role: 'Admin'
    };

    const token = jwt.sign(
        user,
        'process.env.JWT_SECRET',
        {
            expiresIn: '1h'
        }
    );

    res.json({
        success: true,
        token
    });

};
exports.uploadFile = (req, res) => {

    if (!req.file) {

        return res.status(400).json({
            success: false,
            message: 'No File Uploaded'
        });

    }

    res.status(200).json({
        success: true,
        message: 'File Uploaded Successfully',
        file: req.file
    });

};exports.sendOTP = async (req, res) => {

    try {

        const { email } = req.body;

        const otp =
            Math.floor(100000 + Math.random() * 900000);

        await sendOTPEmail(email, otp);

        res.status(200).json({

            success: true,

            message: 'OTP Sent Successfully',

            otp

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};