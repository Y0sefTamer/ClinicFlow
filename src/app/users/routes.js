const express = require('express');
const router = express.Router();

const authController = require('../users/controllers/users.controllers');
const { validateRegister, validateLogin } = require('../users/utils/validation');
const { authenticate } = require('../../common/authenticatemiddleware/authenticate.middleware');
const { authorizeRoles } = require('../../common/authenticatemiddleware/authorizeRoles.middleware');

router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);

// Protected route for the currently authenticated user
router.get('/me', authenticate, authController.me);

// Example of role restriction on an admin-only route:
// router.get('/admin-check', authenticate, authorizeRoles('ADMIN'), (req, res) => {
//   res.status(200).json({ message: 'Admin access granted' });
// });

module.exports = router;