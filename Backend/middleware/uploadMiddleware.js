const multer = require('multer');

const storage = multer.memoryStorage();

// Initialize multer
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 2
    }
});

module.exports = upload;