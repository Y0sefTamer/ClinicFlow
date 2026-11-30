const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');
const { validateRegister, validateLogin } = require('../validations/auth.validation');
const { authenticate } = require('../middlewares/authenticate.middleware');
const { authorizeRoles } = require('../middlewares/authorizeRoles.middleware');

router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);

// Protected route for the currently authenticated user
router.get('/me', authenticate, authController.me);

// Example of role restriction on an admin-only route:
// router.get('/admin-check', authenticate, authorizeRoles('ADMIN'), (req, res) => {
//   res.status(200).json({ message: 'Admin access granted' });
// });

module.exports = router;