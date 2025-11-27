const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const Issue = require("../models/Issue");

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

// Issue a book
router.post("/issue", async (req, res) => {
  try {
    const { bookId, remarks } = req.body;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.available)
      return res.status(400).json({ message: "Book not available" });

    const issueDate = new Date();
    const dueDate = addDays(issueDate, 15);

    const issue = await Issue.create({
      book: book._id,
      serialNumber: book.serialNumber,
      issueDate,
      dueDate,
      remarks: remarks || "",
      fineAmount: 0,
      finePaid: false
    });

    book.available = false;
    await book.save();

    res.json(issue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get issue by serial (for Return Book page)
router.get("/by-serial/:serial", async (req, res) => {
  try {
    const issue = await Issue.findOne({
      serialNumber: req.params.serial,
      returnDate: { $exists: false }
    }).populate("book");

    if (!issue) return res.status(404).json({ message: "No active issue found" });

    res.json(issue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Return book & compute fine
router.post("/return", async (req, res) => {
  try {
    const { serialNumber, returnDate } = req.body;
    const issue = await Issue.findOne({
      serialNumber,
      returnDate: { $exists: false }
    }).populate("book");

    if (!issue) return res.status(404).json({ message: "Issue not found" });

    const retDate = new Date(returnDate);
    issue.returnDate = retDate;

    let fine = 0;
    if (retDate > issue.dueDate) {
      const diffDays = Math.ceil(
        (retDate - issue.dueDate) / (1000 * 60 * 60 * 24)
      );
      fine = diffDays * 10; // ₹10 per extra day
    }
    issue.fineAmount = fine;
    await issue.save();

    issue.book.available = true;
    await issue.book.save();

    res.json(issue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get issue by id (for Pay Fine page)
router.get("/:id", async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id).populate("book");
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.json(issue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Mark fine paid
router.post("/:id/pay", async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });

    issue.finePaid = true;
    await issue.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
