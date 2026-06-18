const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");

// 🛒 ADD TO CART
router.post("/", async (req, res) => {
  try {
    console.log("ADD TO CART:", req.body);

    const { userId, productId, name, price, description } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        products: [],
      });
    }

    cart.products.push({
      productId,
      name,
      price,
      description,
      quantity: 1,
    });

    await cart.save();

    res.json({
      message: "Cart updated successfully",
      cart,
    });
  } catch (err) {
    console.log("🔥 CART ERROR:", err);

    res.status(500).json({
      message: "Server error while updating cart",
      error: err.message,
    });
  }
});

// 📦 GET CART
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.json({ products: [] });
    }

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server error while fetching cart",
      error: err.message,
    });
  }
});

// 🗑 REMOVE FROM CART
router.delete("/:userId/:productId", async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    cart.products = cart.products.filter(
      (item) => item.productId !== productId,
    );

    await cart.save();

    res.json({
      message: "Item removed successfully",
      cart,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error removing item",
      error: err.message,
    });
  }
});

module.exports = router;
