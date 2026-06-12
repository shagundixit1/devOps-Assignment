const express = require('express');
const router = express.Router();

const ADMIN_EMAIL = 'admin@attendance.com';
const ADMIN_PASSWORD = 'admin123';

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      message: 'Login successful',
      user: {
        email: ADMIN_EMAIL,
        name: 'Admin',
        role: 'admin'
      },
      token: 'hardcoded-admin-token-12345'
    });
  }

  return res.status(401).json({ message: 'Invalid email or password' });
});

module.exports = router;
