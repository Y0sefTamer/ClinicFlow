const jwt = require('jsonwebtoken');

const ACCESS_TOKEN = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN_SECRET;

exports.createAccessToken = (user) => {
   return jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
}

exports.createRefreshToken = (user) => {
    return jwt.sign({ userId: user.id }, REFRESH_TOKEN, { expiresIn: '7d' });
}

exports.verifyAccessToken = (token) => {
    try {
        return jwt.verify(token, ACCESS_TOKEN);
    } catch (err) {
        return null;
    }
}

exports.verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, REFRESH_TOKEN);
    } catch (err) {
        return null;
    }
}