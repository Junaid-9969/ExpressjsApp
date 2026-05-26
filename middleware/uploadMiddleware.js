const multer = require('multer');

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, 'uploads/');

    },

    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() + '-' + file.originalname;

        cb(null, uniqueName);

    }

});

const fileFilter = (req, file, cb) => {

    if (
        file.mimetype === 'image/jpeg' ||
        file.mimetype === 'image/png' ||
        file.mimetype === 'image/jpg'
    ) {

        cb(null, true);

    } else {

        cb(
            new Error('Only Image Files Allowed'),
            false
        );

    }

};

const upload = multer({
    storage,
    fileFilter
});

module.exports = upload;