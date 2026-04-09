const Record = require('../models/Record');

exports.createRecord = async (req, res, next) => {
  try {
    const { amount, type, category, date, notes } = req.body;
    if (amount == null || !type || !category || !date) {
      return res.status(400).json({ message: 'amount, type, category, date required' });
    }
    const record = await Record.create({
      amount,
      type,
      category,
      date,
      notes,
      createdBy: req.user.id,
    });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

exports.getRecords = async (req, res, next) => {
  try {
    const { type, category, startDate, endDate } = req.query;
    const filter = { isDeleted: false };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate || endDate) filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);

    const records = await Record.find(filter).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    next(err);
  }
};

exports.getRecordById = async (req, res, next) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, isDeleted: false });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (err) {
    next(err);
  }
};

exports.updateRecord = async (req, res, next) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, isDeleted: false });
    if (!record) return res.status(404).json({ message: 'Record not found' });

    if (req.user.role !== 'admin' && String(record.createdBy) !== req.user.id) {
      return res.status(403).json({ message: 'Not allowed to modify this record' });
    }

    const { amount, type, category, date, notes } = req.body;
    if (amount != null) record.amount = amount;
    if (type) record.type = type;
    if (category) record.category = category;
    if (date) record.date = date;
    if (notes !== undefined) record.notes = notes;

    await record.save();
    res.json(record);
  } catch (err) {
    next(err);
  }
};

exports.deleteRecord = async (req, res, next) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, isDeleted: false });
    if (!record) return res.status(404).json({ message: 'Record not found' });

    if (req.user.role !== 'admin' && String(record.createdBy) !== req.user.id) {
      return res.status(403).json({ message: 'Not allowed to delete this record' });
    }

    record.isDeleted = true;
    await record.save();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};