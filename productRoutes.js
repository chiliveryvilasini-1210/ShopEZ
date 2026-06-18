const express = require("express");
const router = express.Router();

const { addProduct, getProducts } = require("../controllers/productController");

// add product
router.post("/", addProduct);

// get products
router.get("/", getProducts);

module.exports = router;
