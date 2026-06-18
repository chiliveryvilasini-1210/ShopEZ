const Cart = require("../models/Cart");

// ➕ ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    console.log("📦 CART REQUEST:", req.body);

    // validation
    if (!userId || !productId) {
      return res.status(400).json({
        message: "userId and productId are required",
      });
    }

    let cart = await Cart.findOne({ userId });

    // if cart doesn't exist → create new
    if (!cart) {
      cart = new Cart({
        userId,
        products: [
          {
            productId,
            quantity: quantity || 1,
          },
        ],
      });
    } else {
      // check if product already exists in cart
      const index = cart.products.findIndex(
        (p) => p.productId.toString() === productId,
      );

      if (index > -1) {
        // update quantity
        cart.products[index].quantity += quantity || 1;
      } else {
        // add new product
        cart.products.push({
          productId,
          quantity: quantity || 1,
        });
      }
    }

    await cart.save();

    res.status(200).json({
      message: "Cart updated successfully",
      cart,
    });
  } catch (error) {
    console.log("❌ CART ERROR:", error.message);

    res.status(500).json({
      message: "Server error while updating cart",
      error: error.message,
    });
  }
};

// 📦 GET CART
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId }).populate("products.productId");

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.log("❌ GET CART ERROR:", error.message);

    res.status(500).json({
      message: "Server error while fetching cart",
      error: error.message,
    });
  }
};

module.exports = {
  addToCart,
  getCart,
};
