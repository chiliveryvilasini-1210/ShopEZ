const express = require("express");
const router = express.Router();

// IMPORTANT: both functions must be imported
const { placeOrder, getOrders } = require("../controllers/orderController");

// routes
router.post("/place", placeOrder);
router.get("/:userId", getOrders);

module.exports = router;
