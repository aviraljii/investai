const Portfolio = require("../models/Portfolio");
const Stock = require("../models/Stock");

async function getPortfolio(req, res) {
  try {
    const holdings = await Portfolio.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    const stocks = await Stock.find();
    const stockMap = new Map(stocks.map((stock) => [stock.symbol, stock]));

    const enrichedHoldings = holdings.map((holding) => {
      const stock = stockMap.get(holding.stockName);
      const currentPrice = stock?.price || holding.avgPrice;
      const investedValue = holding.quantity * holding.avgPrice;
      const currentValue = holding.quantity * currentPrice;
      const profitLoss = currentValue - investedValue;
      const profitLossPercent = investedValue > 0 ? (profitLoss / investedValue) * 100 : 0;

      return {
        id: holding._id,
        symbol: holding.stockName,
        name: stock?.name || holding.stockName,
        quantity: holding.quantity,
        avgPrice: holding.avgPrice,
        currentPrice,
        investedValue,
        currentValue,
        profitLoss,
        profitLossPercent,
      };
    });

    res.json({
      balance: req.user.balance,
      investedAmount: enrichedHoldings.reduce((sum, holding) => sum + holding.investedValue, 0),
      holdings: enrichedHoldings,
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load portfolio", error: error.message });
  }
}

module.exports = { getPortfolio };
