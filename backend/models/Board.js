const mongoose = require("mongoose");

const boardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    columns: {
      type: [String],
      default: ["To Do", "In Progress", "Done"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Board", boardSchema);
