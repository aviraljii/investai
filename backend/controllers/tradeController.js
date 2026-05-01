const User = require("../models/User");
const Portfolio = require("../models/Portfolio");
const Transaction = require("../models/Transaction");
const Stock = require("../models/Stock");

async function buyStock(req, res) {
  try {
    const { stockName, quantity, price } = req.body;
    const qty = Number(quantity);
    const orderPrice = Number(price);

    if (!stockName || qty <= 0 || orderPrice <= 0) {
      return res.status(400).json({ message: "Stock name, quantity, and price are required" });
    }

    const symbol = stockName.toUpperCase();
    const total = qty * orderPrice;
    const user = await User.findById(req.user._id);

    if (user.balance < total) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    const holding = await Portfolio.findOne({ userId: user._id, stockName: symbol });
    if (holding) {
      const oldValue = holding.quantity * holding.avgPrice;
      const newQuantity = holding.quantity + qty;
      holding.quantity = newQuantity;
      holding.avgPrice = (oldValue + total) / newQuantity;
      await holding.save();
    } else {
      await Portfolio.create({ userId: user._id, stockName: symbol, quantity: qty, avgPrice: orderPrice });
    }

    user.balance -= total;
    await user.save();

    const transaction = await Transaction.create({
      userId: user._id,
      stockName: symbol,
      type: "BUY",
      quantity: qty,
      price: orderPrice,
    });

    res.status(201).json({ message: "Buy order completed", balance: user.balance, transaction });
  } catch (error) {
    res.status(500).json({ message: "Buy order failed", error: error.message });
  }
}

async function sellStock(req, res) {
  try {
    const { stockName, quantity, price } = req.body;
    const qty = Number(quantity);
    const orderPrice = Number(price);

    if (!stockName || qty <= 0 || orderPrice <= 0) {
      return res.status(400).json({ message: "Stock name, quantity, and price are required" });
    }

    const symbol = stockName.toUpperCase();
    const user = await User.findById(req.user._id);
    const holding = await Portfolio.findOne({ userId: user._id, stockName: symbol });

    if (!holding || holding.quantity < qty) {
      return res.status(400).json({ message: "Insufficient holdings" });
    }

    holding.quantity -= qty;
    if (holding.quantity === 0) {
      await holding.deleteOne();
    } else {
      await holding.save();
    }

    user.balance += qty * orderPrice;
    await user.save();

    const transaction = await Transaction.create({
      userId: user._id,
      stockName: symbol,
      type: "SELL",
      quantity: qty,
      price: orderPrice,
    });

    res.status(201).json({ message: "Sell order completed", balance: user.balance, transaction });
  } catch (error) {
    res.status(500).json({ message: "Sell order failed", error: error.message });
  }
}

module.exports = { buyStock, sellStock };
