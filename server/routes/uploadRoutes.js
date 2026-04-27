const express = require('express');
const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

const imageStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "nestmate/images",
    resource_type: "auto"
  }
});

const videoStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "nestmate/videos",
    resource_type: "video"
  }
});

const uploadImages = multer({ storage: imageStorage }).array('images', 8);
const uploadVideo = multer({ storage: videoStorage }).single('video');

router.post('/images', auth, (req, res, next) => {
  uploadImages(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_UNEXPECTED') {
        return res.status(400).json({ success: false, message: 'Too many files. Maximum is 8.' });
      }
      return res.status(400).json({ success: false, message: err.message });
    }
    next();
  });
}, (req, res) => {
  try {
    const urls = req.files.map(file => file.path);
    console.log("Uploaded image URLs:", urls);
    res.json({ success: true, data: urls });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/video', auth, (req, res, next) => {
  uploadVideo(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
    next();
  });
}, (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No video uploaded" });
    }
    res.json({ success: true, data: req.file.path });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
