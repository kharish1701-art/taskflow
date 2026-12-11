const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createBoard,
  getBoards,
  getBoardById,
  addMember,
} = require("../controllers/boardController");

const router = express.Router();

router.post("/", protect, createBoard);
router.get("/", protect, getBoards);
router.get("/:id", protect, getBoardById);
router.post("/:id/members", protect, addMember);

module.exports = router;
