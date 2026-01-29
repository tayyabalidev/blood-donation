const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = 'client/my-app/public/upload/';
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage
});

module.exports = {
    upload
}