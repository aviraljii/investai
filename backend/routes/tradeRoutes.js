const express = require("express");
const { buyStock, sellStock } = require("../controllers/tradeController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/buy", protect, buyStock);
router.post("/sell", protect, sellStock);

module.exports = router;
