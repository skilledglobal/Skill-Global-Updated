import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'node:crypto';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { escapeHtml } from '../utils/escapeHtml.js';
import { sendEmail } from '../utils/sendEmail.js';
import { clearAuthCookie, setAuthCookie, signToken } from '../utils/token.js';
import { config } from '../config/env.js';

const SALT_ROUNDS = 12;
const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;
const RESET_REQUEST_MESSAGE = 'If an account exists for that email, a password reset link has been sent.';
// Used so a login for an unknown email takes as long as a real one (prevents user enumeration by timing).
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', SALT_ROUNDS);

function hashResetToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

export async function register(req, res) {
  const { name, email, phone, password, acceptedTerms } = req.body;

  const existing = await User.exists({ email });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists. Please sign in.', {
      email: 'This email is already registered'
    });
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  let user;
  try {
    // role is never taken from the request: every public signup is a normal "user".
    user = await User.create({ name, email, phone, passwordHash, acceptedTerms, role: 'user' });
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError(409, 'An account with this email already exists. Please sign in.', {
        email: 'This email is already registered'
      });
    }
    throw error;
  }

  setAuthCookie(res, signToken(user._id, false), false);
  res.status(201).json({ success: true, message: 'Your account has been created.', user });
}

export async function login(req, res) {
  const { email, password, rememberMe } = req.body;

  const user = await User.findOne({ email }).select('+passwordHash');
  const passwordOk = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);

  if (!user || !passwordOk) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  user.lastLoginAt = new Date();
  await user.save();

  setAuthCookie(res, signToken(user._id, rememberMe), rememberMe);
  res.json({ success: true, message: 'Signed in successfully.', user });
}

export async function forgotPassword(req, res) {
  const user = await User.findOne({ email: req.body.email });

  if (user) {
    const token = randomBytes(32).toString('hex');
    user.passwordResetTokenHash = hashResetToken(token);
    user.passwordResetExpires = new Date(Date.now() + RESET_TOKEN_TTL_MS);
    await user.save();

    const resetUrl = new URL('/reset-password', `${config.clientUrls[0]}/`);
    resetUrl.searchParams.set('token', token);
    const safeResetUrl = escapeHtml(resetUrl.toString());
    const emailSent = await sendEmail({
      to: user.email,
      subject: 'Reset your Skilled Global password',
      html: `<div style="font-family:Arial,sans-serif;color:#02050f;max-width:600px;line-height:1.6">
        <p>Hello ${escapeHtml(user.name)},</p>
        <p>We received a request to reset your Skilled Global password. Use the link below within one hour:</p>
        <p><a href="${safeResetUrl}" style="display:inline-block;padding:10px 18px;background:#1238f5;color:#ffffff;text-decoration:none;font-weight:700;border-radius:6px">Reset your password</a></p>
        <p>If you did not request this, you can ignore this email.</p>
        <p>Regards,<br/>Skilled Global team</p>
      </div>`
    });

    if (!emailSent) {
      console.error(`Password reset email could not be delivered for user ${user._id}.`);
    }
  }

  res.json({ success: true, message: RESET_REQUEST_MESSAGE });
}

export async function resetPassword(req, res) {
  const tokenHash = hashResetToken(req.body.token);
  const user = await User.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpires: { $gt: new Date() }
  });

  if (!user) {
    throw new ApiError(400, 'This password reset link is invalid or expired. Please request a new one.');
  }

  const passwordHash = await bcrypt.hash(req.body.password, SALT_ROUNDS);
  const result = await User.updateOne(
    {
      _id: user._id,
      passwordResetTokenHash: tokenHash,
      passwordResetExpires: { $gt: new Date() }
    },
    {
      $set: { passwordHash },
      $unset: { passwordResetTokenHash: 1, passwordResetExpires: 1 }
    }
  );

  if (result.modifiedCount !== 1) {
    throw new ApiError(400, 'This password reset link is invalid or expired. Please request a new one.');
  }

  res.json({ success: true, message: 'Your password has been reset. You can now sign in.' });
}

export function logout(_req, res) {
  clearAuthCookie(res);
  res.json({ success: true, message: 'Signed out.' });
}

export function me(req, res) {
  res.json({ success: true, user: req.user });
}
