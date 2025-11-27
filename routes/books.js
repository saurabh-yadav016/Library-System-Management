const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// Seed some books
router.get("/seed", async (req, res) => {
  try {
    const count = await Book.countDocuments();
    if (count === 0) {
      await Book.insertMany([
        {
          title: "Data Structures in C",
          author: "Reema Thareja",
          category: "CS",
          available: true,
          serialNumber: "DSC-001"
        },
        {
          title: "Operating System Concepts",
          author: "Galvin",
          category: "CS",
          available: true,
          serialNumber: "OS-101"
        }
      ]);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

// Get available books
router.get("/available", async (req, res) => {
  try {
    const books = await Book.find({ available: true });
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
