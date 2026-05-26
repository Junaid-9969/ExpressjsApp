const authMiddleware = (req, res, next) => {

   const isLoggedIn = false;

    if (!isLoggedIn) {

        return res.status(401).json({
            success: false,
            message: 'Unauthorized Access'
        });

    }

    next();
};

module.exports = authMiddleware;