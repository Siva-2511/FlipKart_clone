// src/pages/Todos.jsx
import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Load all todos
  const loadTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/todo`);
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setTodos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Error loading todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Add a todo
  const addTodo = async () => {
    const trimmed = (title || "").trim();
    if (!trimmed) return alert("Please type a title");
    try {
      const res = await fetch(`${API_BASE}/api/todo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmed }),
      });
      if (!res.ok) throw new Error("Failed to add todo");
      const newTodo = await res.json();
      setTodos((prev) => [...prev, newTodo]);
      setTitle("");
      setMessage("✅ Todo added successfully!");
    } catch (err) {
      setError(err.message || "Add failed");
    }
  };

  // Toggle completed
  const toggleComplete = async (todo) => {
    try {
      const res = await fetch(`${API_BASE}/api/todo/${todo._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed, title: todo.title }),
      });
      if (!res.ok) throw new Error("Update failed");
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      setError(err.message || "Update failed");
    }
  };

  // Delete single todo
  const deleteTodo = async (id) => {
    if (!confirm("Delete this todo?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/todo/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setTodos((prev) => prev.filter((t) => t._id !== id));
      setMessage("🗑️ Todo deleted successfully!");
    } catch (err) {
      setError(err.message || "Delete failed");
    }
  };

  // Clear all todos
  const clearAll = async () => {
    if (!confirm("Delete ALL todos?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/todo`, { method: "DELETE" });
      if (!res.ok) throw new Error("Clear failed");
      setTodos([]);
      setMessage("🧹 All todos cleared!");
    } catch (err) {
      setError(err.message || "Clear failed");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "24px auto", padding: 20 }}>
      <h2 style={{ textAlign: "center", color: "#2874f0", marginBottom: "20px" }}>
        ✅ Todo Manager
      </h2>

      {/* Input Section */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 20,
          background: "#f9f9f9",
          padding: 12,
          borderRadius: 8,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title"
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: "10px 16px",
            background: "#2874f0",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Add
        </button>
        <button
          onClick={clearAll}
          style={{
            padding: "10px 16px",
            background: "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Clear All
        </button>
      </div>

      {/* Feedback */}
      {loading && <p style={{ textAlign: "center" }}>⏳ Loading todos...</p>}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      {message && <p style={{ color: "green", textAlign: "center" }}>{message}</p>}

      {/* Todo List */}
      {todos.length === 0 && !loading ? (
        <p style={{ textAlign: "center" }}>No todos yet.</p>
      ) : (
        todos.map((t) => (
          <div
            key={t._id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: 12,
              border: "1px solid #eee",
              borderRadius: 8,
              marginBottom: 10,
              background: "#fff",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              transition: "transform 0.2s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <label style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
              <input
                type="checkbox"
                checked={!!t.completed}
                onChange={() => toggleComplete(t)}
              />
              <span
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                  color: t.completed ? "#888" : "#333",
                  fontSize: "16px",
                }}
              >
                {t.title}
              </span>
            </label>

            <button
              onClick={() => deleteTodo(t._id)}
              style={{
                padding: "8px 12px",
                background: "#e74c3c",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}