const mongoose = require("mongoose");
const { Schema } = mongoose;

const issueSchema = new Schema({
  book: { type: Schema.Types.ObjectId, ref: "Book", required: true },
  serialNumber: { type: String, required: true },
  issueDate: { type: Date, required: true },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date },
  remarks: { type: String },
  fineAmount: { type: Number, default: 0 },
  finePaid: { type: Boolean, default: false }
});

module.exports = mongoose.model("Issue", issueSchema);
