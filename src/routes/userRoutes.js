const router = require('express').Router();
const auth = require('../middleware/auth.js');
const authorize = require('../middleware/authorize.js');
const { createUser, getUsers, updateUser } = require('../controllers/userController.js');

router.use(auth);
router.use(authorize('admin'));

router.post('/', createUser);
router.get('/', getUsers);
router.patch('/:id', updateUser);

module.exports = router;
