const Transaction = require('../models/Transaction');

exports.createTransaction = async (req, res) => {
  try {
    const { title, type, category, value, date } = req.body;

    if (!title || !type || !category || value === undefined) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!['entrada', 'saida'].includes(type)) {
      return res.status(400).json({ error: 'Type must be "entrada" or "saida"' });
    }

    if (value < 0) {
      return res.status(400).json({ error: 'Value must be positive' });
    }

    const transaction = new Transaction({ title, type, category, value, date });
    await transaction.save();

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};

    const transactions = await Transaction.find(filter).sort({ date: -1 });

    const balance = transactions.reduce((acc, transaction) => {
      return transaction.type === 'entrada' 
        ? acc + transaction.value 
        : acc - transaction.value;
    }, 0);

    res.json({ transactions, balance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateTransaction = async (req, res) => {
  try {
    const { title, type, category, value, date } = req.body;

    if (type && !['entrada', 'saida'].includes(type)) {
      return res.status(400).json({ error: 'Type must be "entrada" or "saida"' });
    }

    if (value !== undefined && value < 0) {
      return res.status(400).json({ error: 'Value must be positive' });
    }

    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      { title, type, category, value, date },
      { new: true, runValidators: true }
    );

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
