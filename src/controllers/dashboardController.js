const Record = require('../models/Record');

exports.getSummary = async (req, res, next) => {
  try {
    const records = await Record.find({ isDeleted: false });
    let totalIncome = 0;
    let totalExpense = 0;
    records.forEach((r) => {
      if (r.type === 'income') totalIncome += r.amount;
      else totalExpense += r.amount;
    });
    const netBalance = totalIncome - totalExpense;
    res.json({ totalIncome, totalExpense, netBalance });
  } catch (err) {
    next(err);
  }
};

exports.getCategoryTotals = async (req, res, next) => {
  try {
    const result = await Record.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: { category: '$category', type: '$type' },
          totalAmount: { $sum: '$amount' },
        },
      },
    ]);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getMonthlyTrend = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const start = new Date(`${year}-01-01`);
    const end = new Date(`${year + 1}-01-01`);

    const result = await Record.aggregate([
      { $match: { isDeleted: false, date: { $gte: start, $lt: end } } },
      {
        $group: {
          _id: { month: { $month: '$date' }, type: '$type' },
          totalAmount: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.month': 1 } },
    ]);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getRecentActivity = async (req, res, next) => {
  try {
    const records = await Record.find({ isDeleted: false })
      .sort({ date: -1 })
      .limit(10);
    res.json(records);
  } catch (err) {
    next(err);
  }
};