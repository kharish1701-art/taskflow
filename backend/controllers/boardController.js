const Board = require("../models/Board");
const Card = require("../models/Card");
const User = require("../models/User");

// @route POST /api/boards
const createBoard = async (req, res) => {
  try {
    const { title } = req.body;
    const board = await Board.create({
      title,
      owner: req.user._id,
      members: [req.user._id],
    });
    res.status(201).json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/boards  (all boards the logged-in user is a member of)
const getBoards = async (req, res) => {
  try {
    const boards = await Board.find({ members: req.user._id }).sort({ createdAt: -1 });
    res.json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/boards/:id  (board details + its cards)
const getBoardById = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id).populate("members", "name email");
    if (!board) return res.status(404).json({ message: "Board not found" });

    const isMember = board.members.some((m) => m._id.toString() === req.user._id.toString());
    if (!isMember) return res.status(403).json({ message: "Not a member of this board" });

    const cards = await Card.find({ board: board._id }).sort({ order: 1 });
    res.json({ board, cards });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/boards/:id/members  (invite a teammate by email)
const addMember = async (req, res) => {
  try {
    const { email } = req.body;
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ message: "Board not found" });

    const userToAdd = await User.findOne({ email });
    if (!userToAdd) return res.status(404).json({ message: "User with that email not found" });

    if (board.members.includes(userToAdd._id)) {
      return res.status(400).json({ message: "User already a member" });
    }

    board.members.push(userToAdd._id);
    await board.save();
    res.json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBoard, getBoards, getBoardById, addMember };
