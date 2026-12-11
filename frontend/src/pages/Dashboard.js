import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const fetchBoards = async () => {
    const { data } = await api.get("/boards");
    setBoards(data);
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api.post("/boards", { title });
    setTitle("");
    fetchBoards();
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>TaskFlow</h1>
        <div>
          <span>Hi, {user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <form onSubmit={handleCreateBoard} className="new-board-form">
        <input
          type="text"
          placeholder="New board title (e.g. Sprint 1)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">+ Create Board</button>
      </form>

      <div className="board-grid">
        {boards.map((board) => (
          <Link key={board._id} to={`/board/${board._id}`} className="board-card">
            {board.title}
          </Link>
        ))}
        {boards.length === 0 && <p>No boards yet. Create your first one above.</p>}
      </div>
    </div>
  );
}
