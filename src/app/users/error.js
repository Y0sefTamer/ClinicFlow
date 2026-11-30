const AppError = require('../../common/errors/AppError');

module.exports.errors = {
    userNotFoundError: new AppError("User not found", 404),
    userAlreadyExistsError: new AppError("User already exists", 400),
    invalidPasswordError: new AppError("Invalid password", 401),
    invalidAccessTokenError: new AppError("Invalid access token", 401),
    userIdIsRequiredError: new AppError("User ID is required", 400),
    emailAndPasswordRequiredError: new AppError("Email and password are required", 400),
    fullNameEmailAndPasswordRequiredError: new AppError("Full name, email, and password are required", 400),
};