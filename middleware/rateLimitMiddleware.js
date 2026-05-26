const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({

    windowMs: 60 * 1000,

    max: 5,

    message: {
        success: false,
        message: 'Too Many Requests, Please Try Again Later'
    },

    standardHeaders: true,

    legacyHeaders: false

});

module.exports = apiLimiter;