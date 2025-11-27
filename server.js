const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/library_lms")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Mongo error", err));

// API routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/books", require("./routes/books"));
app.use("/api/issues", require("./routes/issues"));

// Serve frontend
const publicPath = path.join(__dirname, "public");
app.use(express.static(publicPath));

// 🔥 Add this route so "/" opens login page
app.get("/", (req, res) => {
  res.sendFile(path.join(publicPath, "login.html"));
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
