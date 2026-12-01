const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');
const uploadCloudinary = require('../controllers/uploadController');

// Local Multer upload
router.post('/upload', upload.single('file'), (req, res) => {
    res.status(200).json({
        msg: "File uploaded successfully",
        file: req.file
    });
});

// Cloudinary upload
router.post('/upload-cloud', upload.single('file'), uploadCloudinary);

module.exports = router;