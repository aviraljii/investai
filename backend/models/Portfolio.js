const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    stockName: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    avgPrice: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

portfolioSchema.index({ userId: 1, stockName: 1 }, { unique: true });

module.exports = mongoose.model("Portfolio", portfolioSchema);
