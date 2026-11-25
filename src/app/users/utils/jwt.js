const jwt = require('jsonwebtoken');

const ACCESS_TOKEN = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN_SECRET;

exports.createAccessToken = (user) => {
    return jwt.sign({ email: user.email }, ACCESS_TOKEN, { expiresIn: '15m' });
}

exports.createRefreshToken = (user) => {
    return jwt.sign({ email: user.email }, REFRESH_TOKEN);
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