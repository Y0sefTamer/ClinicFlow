const hash = require('../utils/hash');
const jwt = require('../utils/jwt');
const userRepository = require('../repositories/users.repository');
const { errors } = require('../error');

exports.registerUser = async ({ full_name, email, phone, password }) => {
  if (!full_name || !email || !password) {
    throw errors.fullNameEmailAndPasswordRequiredError;
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await userRepository.findByEmail(normalizedEmail);
  if (existingUser) {
    throw errors.userAlreadyExistsError;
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
  if (!email || !password) {
    throw errors.emailAndPasswordRequiredError;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await userRepository.findByEmail(normalizedEmail);

  if (!user) {
    throw errors.userNotFoundError;
  }

  if (user.is_active === false) {
    throw errors.invalidAccessTokenError;
  }

  const isMatch = await hash.comparePassword(password, user.password_hash);
  if (!isMatch) {
    throw errors.invalidPasswordError;
  }

  const token = jwt.createAccessToken({ userId: user.id, role: user.role });
  const { password_hash, ...safeUser } = user;
  return { user: safeUser, token };
};

exports.getUserById = async (userId) => {
  if (!userId) {
    throw errors.userIdIsRequiredError;
  }

  const user = await userRepository.findById(userId);
  if (!user) {
    throw errors.userNotFoundError;
  }

  const { password_hash, ...safeUser } = user;
  return safeUser;
};