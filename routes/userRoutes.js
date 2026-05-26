const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const jwtMiddleware = require('../middleware/jwtMiddleware');
const upload = require('../middleware/uploadMiddleware');

const { body, validationResult } =
require('express-validator');

const {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    errorRoute,
    sessionRoute,
    generateToken,
    uploadFile,
    sendOTP
} = require('../controllers/userController');

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     description: Returns all users
 *     responses:
 *       200:
 *         description: Success
 */
/*
GET METHOD
*/

//router.get('/users', authMiddleware, getUsers);
router.get('/users', getUsers);
/*
POST METHOD
*/
router.post(

    '/users',

    [

        body('name')
            .notEmpty()
            .withMessage('Name is required'),

        body('email')
            .isEmail()
            .withMessage('Valid email required'),

        body('password')
            .isLength({ min: 6 })
            .withMessage(
                'Password must be at least 6 characters'
            )

    ],

    (req, res, next) => {

        const errors =
            validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({

                success: false,

                errors: errors.array()

            });

        }

        next();

    },

    createUser
);

/*
PUT METHOD
*/
router.put('/users/:id', updateUser);

/*
DELETE METHOD
*/
router.delete('/users/:id', deleteUser);


router.get('/error', errorRoute);
router.get('/session', sessionRoute);
router.get('/token', generateToken);

router.get(
    '/protected',
    jwtMiddleware,
    (req, res) => {

        res.json({
            success: true,
            message: 'Protected Route Accessed',
            user: req.user
        });

    }
);

router.post(
    '/upload',
    upload.single('image'),
    uploadFile
);

router.post('/send-otp', sendOTP);

module.exports = router;