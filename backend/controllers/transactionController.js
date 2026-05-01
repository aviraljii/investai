const Transaction = require("../models/Transaction");
const Stock = require("../models/Stock");

async function getTransactions(req, res) {
  try {
    const transactions = await Transaction.find({ userId: req.user._id }).sort({ createdAt: -1 });
    const stocks = await Stock.find();
    const stockMap = new Map(stocks.map((stock) => [stock.symbol, stock]));

    res.json(
      transactions.map((transaction) => {
        const stock = stockMap.get(transaction.stockName);
        return {
          id: transaction._id,
          type: transaction.type,
          symbol: transaction.stockName,
          name: stock?.name || transaction.stockName,
          quantity: transaction.quantity,
          price: transaction.price,
          total: transaction.quantity * transaction.price,
          date: transaction.date || transaction.createdAt,
          status: "COMPLETED",
        };
      })
    );
  } catch (error) {
    res.status(500).json({ message: "Could not load transactions", error: error.message });
  }
}

module.exports = { getTransactions };
