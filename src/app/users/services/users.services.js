const hash = require('../utils/hash')
const jwt = require('../utils/jwt')
const userRepository = require('../repositories/users.repository')



exports.registerUser = async ({ full_name, email, phone, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await userRepository.findByEmail(normalizedEmail);
  if (existingUser) {
    const error = new Error('Email is already registered');
    error.statusCode = 409;
    throw error;
  }
    const hashedPassword = await hash.hashPassword(password);
    const user = await userRepository.createUser({
    full_name: full_name.trim(),
    email: normalizedEmail,
    phone: phone ? phone.trim() : null,
    password_hash: hashedPassword,
    role: 'PATIENT',
  });

  const token = jwt.createAccessToken({ userId: user.id, role: user.role });
  return { user, token };
};

exports.loginUser = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await userRepository.findByEmail(normalizedEmail);
    if (!user) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }
    if (user.is_active === false) {
  const error = new Error('Account is inactive');
  error.statusCode = 403;
  throw error;
}
    const isMatch = await hash.comparePassword(password, user.password_hash);
    if (!isMatch) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }
    const token = jwt.createAccessToken({ userId: user.id, role: user.role });
    const { password_hash, ...safeUser } = user;
    return { user: safeUser, token }; 
}

exports.getUserById = async (userId) => {
  const user = await userRepository.findById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }
    const { password_hash, ...safeUser } = user;
    return safeUser;
}