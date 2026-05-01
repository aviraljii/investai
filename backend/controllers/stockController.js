const Stock = require("../models/Stock");

const dummyStocks = [
  { symbol: "TCS", name: "Tata Consultancy Services", price: 3520, change: 45, volume: 1250000 },
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2450, change: 32, volume: 3500000 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1020, change: 15, volume: 4200000 },
];

async function seedStocks() {
  for (const stock of dummyStocks) {
    await Stock.findOneAndUpdate({ symbol: stock.symbol }, stock, { upsert: true, new: true });
  }
}

async function getStocks(req, res) {
  try {
    const count = await Stock.countDocuments();
    if (count === 0) {
      await seedStocks();
    }

    const stocks = await Stock.find().sort({ symbol: 1 });
    res.json(stocks);
  } catch (error) {
    res.status(500).json({ message: "Could not load stocks", error: error.message });
  }
}

module.exports = { getStocks, seedStocks };
