const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const cardSchema = new mongoose.Schema(
  {
    board: { type: mongoose.Schema.Types.ObjectId, ref: "Board", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    columnName: { type: String, required: true },
    order: { type: Number, default: 0 },
    dueDate: { type: Date },
    labels: [{ type: String }],
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    comments: [commentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Card", cardSchema);
