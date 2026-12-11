const Card = require("../models/Card");
const Board = require("../models/Board");

// @route POST /api/cards
const createCard = async (req, res) => {
  try {
    const { boardId, title, columnName, description, dueDate, labels } = req.body;

    const board = await Board.findById(boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    const cardCount = await Card.countDocuments({ board: boardId, columnName });

    const card = await Card.create({
      board: boardId,
      title,
      description,
      columnName,
      dueDate,
      labels,
      order: cardCount,
    });

    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/cards/:id  (edit details, or move to a new column/order)
const updateCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ message: "Card not found" });

    const { title, description, columnName, order, dueDate, labels, assignedTo } = req.body;

    if (title !== undefined) card.title = title;
    if (description !== undefined) card.description = description;
    if (columnName !== undefined) card.columnName = columnName;
    if (order !== undefined) card.order = order;
    if (dueDate !== undefined) card.dueDate = dueDate;
    if (labels !== undefined) card.labels = labels;
    if (assignedTo !== undefined) card.assignedTo = assignedTo;

    await card.save();
    res.json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route DELETE /api/cards/:id
const deleteCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ message: "Card not found" });

    await card.deleteOne();
    res.json({ message: "Card deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/cards/:id/comments
const addComment = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ message: "Card not found" });

    card.comments.push({ text: req.body.text, author: req.user._id });
    await card.save();
    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createCard, updateCard, deleteCard, addComment };
