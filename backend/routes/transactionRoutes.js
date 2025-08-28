const express = require("express");
const Transaction = require("../models/Transaction");
const Product = require("../models/Product");
const router = express.Router();

// Get all transactions
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find().populate("product");
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create transaction
router.post("/", async (req, res) => {
  try {
    const { productId, type, quantity } = req.body;

    // Find the product
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Adjust stock
    if (type === "IN") {
      product.quantity += quantity;
    } else if (type === "OUT") {
      if (product.quantity < quantity) {
        return res.status(400).json({ message: "Not enough stock" });
      }
      product.quantity -= quantity;
    }

    await product.save();

    // Save transaction
    const transaction = new Transaction({
      product: productId,
      type,
      quantity
    });
    await transaction.save();

    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
