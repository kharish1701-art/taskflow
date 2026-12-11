import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

export default function BoardView() {
  const { id } = useParams();
  const [board, setBoard] = useState(null);
  const [cards, setCards] = useState([]);
  const [newCardTitle, setNewCardTitle] = useState({});
  const [draggedCardId, setDraggedCardId] = useState(null);

  const fetchBoard = async () => {
    const { data } = await api.get(`/boards/${id}`);
    setBoard(data.board);
    setCards(data.cards);
  };

  useEffect(() => {
    fetchBoard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddCard = async (columnName) => {
    const title = (newCardTitle[columnName] || "").trim();
    if (!title) return;
    await api.post("/cards", { boardId: id, title, columnName });
    setNewCardTitle({ ...newCardTitle, [columnName]: "" });
    fetchBoard();
  };

  const handleDeleteCard = async (cardId) => {
    await api.delete(`/cards/${cardId}`);
    fetchBoard();
  };

  // --- Drag and drop handlers (native HTML5 DnD, no external library) ---
  const handleDragStart = (cardId) => setDraggedCardId(cardId);

  const handleDrop = async (columnName) => {
    if (!draggedCardId) return;
    await api.put(`/cards/${draggedCardId}`, { columnName });
    setDraggedCardId(null);
    fetchBoard();
  };

  if (!board) return <p>Loading board...</p>;

  return (
    <div className="board-view">
      <div className="board-view-header">
        <Link to="/dashboard">&larr; Back to boards</Link>
        <h2>{board.title}</h2>
      </div>

      <div className="columns">
        {board.columns.map((columnName) => (
          <div
            key={columnName}
            className="column"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(columnName)}
          >
            <h3>{columnName}</h3>

            {cards
              .filter((c) => c.columnName === columnName)
              .map((card) => (
                <div
                  key={card._id}
                  className="card"
                  draggable
                  onDragStart={() => handleDragStart(card._id)}
                >
                  <p>{card.title}</p>
                  <button onClick={() => handleDeleteCard(card._id)}>✕</button>
                </div>
              ))}

            <div className="add-card">
              <input
                type="text"
                placeholder="+ Add a card"
                value={newCardTitle[columnName] || ""}
                onChange={(e) =>
                  setNewCardTitle({ ...newCardTitle, [columnName]: e.target.value })
                }
                onKeyDown={(e) => e.key === "Enter" && handleAddCard(columnName)}
              />
              <button onClick={() => handleAddCard(columnName)}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
