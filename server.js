const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Configure Multer memory storage for image validation
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB Max
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('INVALID_FILE_TYPE'));
    }
  }
});

const delay = (ms = 600) => new Promise(resolve => setTimeout(resolve, ms));

// Registration Endpoint
app.post('/api/register', (req, res) => {
  upload.single('avatar')(req, res, async (err) => {
    await delay(); // Simulate realistic network processing time

    const errors = {};

    // 1. File Upload Validation
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        errors.avatar = 'Profile image size must be under 2MB.';
      } else if (err.message === 'INVALID_FILE_TYPE') {
        errors.avatar = 'Only JPG, PNG, and WebP images are allowed.';
      } else {
        errors.avatar = 'File processing failed.';
      }
    } else if (!req.file) {
      errors.avatar = 'Profile picture upload is required.';
    }

    const { fullName, email, department, startDate, bio } = req.body;

    // 2. Server-Side Text Fields Validation
    if (!fullName || fullName.trim().length < 3) {
      errors.fullName = 'Full name must be at least 3 characters long.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      errors.email = 'A valid corporate email address is required.';
    }

    const validDepartments = ['Engineering', 'Design', 'Marketing', 'Product'];
    if (!department || !validDepartments.includes(department)) {
      errors.department = 'Please select a valid department.';
    }

    if (!startDate) {
      errors.startDate = 'Onboarding start date is required.';
    } else {
      const selectedDate = new Date(startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.startDate = 'Start date cannot be set in the past.';
      }
    }

    if (!bio || bio.trim().length < 10) {
      errors.bio = 'Biography must contain at least 10 characters.';
    }

    // Return Server Errors if any rule fails
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: 'Server validation failed. Please fix highlighted fields.',
        errors
      });
    }

    // Success Payload
    res.status(201).json({
      message: 'Employee onboarded successfully!',
      user: {
        fullName,
        email,
        department,
        startDate,
        avatarName: req.file.originalname
      }
    });
  });
});

app.listen(PORT, () => console.log(`Form API active on http://localhost:${PORT}`));