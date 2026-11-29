const userService = require('../services/users.services');  

exports.register = async (req, res, next) => {
  try {
    const result = await userService.registerUser(req.body);

    return res.status(201).json({
      message: 'User registered successfully',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await userService.loginUser(req.body);

    return res.status(200).json({
      message: 'Login successful',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.user.userId);

    return res.status(200).json({
      data: { user },
    });
  } catch (err) {
    return next(err);
  }
};