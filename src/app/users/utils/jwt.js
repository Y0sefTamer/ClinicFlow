const jwt = require('jsonwebtoken');

function getAccessSecret() {
  if (!process.env.ACCESS_TOKEN_SECRET) {
    throw new Error('ACCESS_TOKEN_SECRET is missing in environment variables');
  }
  return process.env.ACCESS_TOKEN_SECRET;
}

function getRefreshSecret() {
  if (!process.env.REFRESH_TOKEN_SECRET) {
    throw new Error('REFRESH_TOKEN_SECRET is missing in environment variables');
  }
  return process.env.REFRESH_TOKEN_SECRET;
}

exports.createAccessToken = ({ userId, role }) => {
  return jwt.sign(
    { userId, role },
    getAccessSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

exports.createRefreshToken = ({ userId }) => {
  return jwt.sign(
    { userId },
    getRefreshSecret(),
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
  );
};

exports.verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, getAccessSecret());
  } catch (err) {
    return null;
  }
};

exports.verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, getRefreshSecret());
  } catch (err) {
    return null;
  }
};