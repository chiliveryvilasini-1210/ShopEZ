const Cart = require("../models/Cart");
const Order = require("../models/Order");

// ✅ Place Order
exports.placeOrder = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // find user's cart
    const cart = await Cart.findOne({ userId });

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // create order
    const newOrder = new Order({
      userId,
      products: cart.products,
      totalAmount: cart.products.reduce((sum, item) => sum + item.price, 0),
      status: "Placed",
    });

    await newOrder.save();

    // clear cart after order
    cart.products = [];
    await cart.save();

    res.json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error while placing order",
      error: error.message,
    });
  }
};

// ✅ Get Orders of a User
exports.getOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId });

    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error while fetching orders",
      error: error.message,
    });
  }
};
