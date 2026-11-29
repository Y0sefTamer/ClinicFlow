function createValidationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

exports.validateRegister = (req, res, next) => {
  const { full_name, email, phone, password } = req.body || {};

  if (!full_name || typeof full_name !== 'string' || !full_name.trim()) {
    return next(createValidationError('full_name is required'));
  }

  if (!email || !isValidEmail(email)) {
    return next(createValidationError('A valid email is required'));
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return next(createValidationError('password must be at least 6 characters'));
  }

  if (phone !== undefined && phone !== null && typeof phone !== 'string') {
    return next(createValidationError('phone must be a string'));
  }

  return next();
};

exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body || {};

  if (!email || !isValidEmail(email)) {
    return next(createValidationError('A valid email is required'));
  }

  if (!password || typeof password !== 'string' || !password.trim()) {
    return next(createValidationError('password is required'));
  }

  return next();
};