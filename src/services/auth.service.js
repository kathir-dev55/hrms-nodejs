const crypto = require('crypto');
const User = require('../models/User');
const PasswordReset = require('../models/PasswordReset');
const { generateToken, generateRefreshToken, createTokenPayload } = require('../utils/jwt.utils');
const { PASSWORD_RESET_EXPIRE_HOURS } = require('../config/constants');

class AuthService {
  async register(userData) {
    const { name, email, employeeId, password, role } = userData;

    const existingUser = await User.findOne({ $or: [{ email }, { employeeId }] });
    if (existingUser) {
      if (existingUser.email === email.toLowerCase()) {
        throw Object.assign(new Error('Email already registered'), { statusCode: 409 });
      }
      throw Object.assign(new Error('Employee ID already exists'), { statusCode: 409 });
    }

    const user = await User.create({ name, email, employeeId, password, role });

    const payload = createTokenPayload(user);
    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return { user, token, refreshToken };
  }

  async login(email, password) {
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 });
    }
    if (!user.isActive) {
      throw Object.assign(new Error('Account deactivated. Contact admin.'), { statusCode: 403 });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 });
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const payload = createTokenPayload(user);
    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const userObj = user.toJSON();

    return { user: userObj, token, refreshToken };
  }

  async forgotPassword(email) {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Don't reveal whether email exists - return mock success
      return { message: 'If an account exists, a reset link has been sent.' };
    }

    // Invalidate old tokens
    await PasswordReset.deleteMany({ userId: user._id });

    // Generate raw token
    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    await PasswordReset.create({
      userId: user._id,
      token: hashedToken,
      expiresAt: new Date(Date.now() + PASSWORD_RESET_EXPIRE_HOURS * 60 * 60 * 1000)
    });

    const resetLink = `http://localhost:4200/auth/reset-password?token=${rawToken}&email=${email}`;

    // Mock email sending - in production use nodemailer/SendGrid
    console.log(`\n📧 Password Reset Link (Mock):\n${resetLink}\n`);

    return {
      message: 'Password reset link sent to your email.',
      resetLink // Remove in production
    };
  }

  async resetPassword(token, email, newPassword) {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw Object.assign(new Error('Invalid reset request'), { statusCode: 400 });
    }

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const resetRecord = await PasswordReset.findOne({
      userId: user._id,
      token: hashedToken,
      used: false,
      expiresAt: { $gt: new Date() }
    });

    if (!resetRecord) {
      throw Object.assign(new Error('Invalid or expired reset token'), { statusCode: 400 });
    }

    user.password = newPassword;
    await user.save();

    resetRecord.used = true;
    await resetRecord.save();

    return { message: 'Password reset successfully. Please login.' };
  }

  async getMe(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }
    return user;
  }
}

module.exports = new AuthService();
