const router = require('express').Router();
const auth = require('../middleware/auth.js');
const authorize = require('../middleware/authorize.js');
const {
  getSummary,
  getCategoryTotals,
  getMonthlyTrend,
  getRecentActivity,
} = require('../controllers/dashboardController.js');

router.use(auth);
router.use(authorize(['viewer', 'analyst', 'admin']));

router.get('/summary', getSummary);
router.get('/category-totals', getCategoryTotals);
router.get('/monthly-trend', getMonthlyTrend);
router.get('/recent-activity', getRecentActivity);

module.exports = router;
