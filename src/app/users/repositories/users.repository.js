const db = require('../../../common/db/db');

exports.findByEmail = async (email) => {
  return db('users')
    .select('id', 'full_name', 'email', 'phone', 'password_hash', 'role', 'is_active')
    .where({ email })
    .first();
};

exports.findById = async (id) => {
  return db('users')
    .select('id', 'full_name', 'email', 'phone', 'role', 'is_active', 'created_at')
    .where({ id })
    .first();
};

exports.createUser = async ({ full_name, email, phone, password_hash, role = 'PATIENT' }) => {
  const [user] = await db('users')
    .insert({
      full_name,
      email,
      phone,
      password_hash,
      role,
    })
    .returning(['id', 'full_name', 'email', 'phone', 'role', 'is_active', 'created_at']);

  return user;
};