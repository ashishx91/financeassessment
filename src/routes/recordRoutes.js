const router = require('express').Router();
const auth = require('../middleware/auth.js');
const authorize = require('../middleware/authorize.js');
const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require('../controllers/recordController.js');

router.use(auth);

router.get('/', authorize(['viewer', 'analyst', 'admin']), getRecords);
router.get('/:id', authorize(['viewer', 'analyst', 'admin']), getRecordById);

router.post('/', authorize(['analyst', 'admin']), createRecord);
router.patch('/:id', authorize(['analyst', 'admin']), updateRecord);
router.delete('/:id', authorize(['analyst', 'admin']), deleteRecord);

module.exports = router;
