import Payment from '../models/Payment.js';

export const createPayment = async (req, res) => {
  try {
    const payment = await Payment.create({ ...req.body, user: req.user.id });
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
