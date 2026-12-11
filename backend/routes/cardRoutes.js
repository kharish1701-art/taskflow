const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createCard,
  updateCard,
  deleteCard,
  addComment,
} = require("../controllers/cardController");

const router = express.Router();

router.post("/", protect, createCard);
router.put("/:id", protect, updateCard);
router.delete("/:id", protect, deleteCard);
router.post("/:id/comments", protect, addComment);

module.exports = router;
