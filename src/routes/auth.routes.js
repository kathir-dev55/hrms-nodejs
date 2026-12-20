const express = require('express');
const router = express.Router();
const {
  authLimiter,
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  register,
  login,
  forgotPassword,
  resetPassword,
  getMe,
  logout
} = require('../controllers/auth.controller');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');

router.post('/register', authLimiter, registerValidation, validate, register);
router.post('/login', authLimiter, loginValidation, validate, login);
router.post('/forgot-password', authLimiter, forgotPasswordValidation, validate, forgotPassword);
router.post('/reset-password', authLimiter, resetPasswordValidation, validate, resetPassword);
router.get('/me', authenticate, getMe);
router.post('/logout', authenticate, logout);

module.exports = router;
