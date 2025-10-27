// client/src/components/TaskList.jsx
import React, { useState } from "react";

export default function TaskList({ tasks, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) return;
    await onUpdate(id, { title: editTitle.trim() });
    cancelEdit();
  };

  const toggleComplete = async (task) => {
    await onUpdate(task._id, { completed: !task.completed });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this task? This action cannot be undone.")) {
      onDelete(id);
    }
  }

  return (
    <div>
      {tasks.length === 0 && <p>No tasks — add your first task above.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map(task => (
          <li key={task._id} style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.5rem",
            borderBottom: "1px solid #eee"
          }}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task)}
            />
            <div style={{ flex: 1 }}>
              {editingId === task._id ? (
                <div style={{ display: "flex", gap: ".5rem" }}>
                  <input value={editTitle} onChange={e => setEditTitle(e.target.value)} style={{ flex: 1 }} />
                  <button onClick={() => saveEdit(task._id)}>Save</button>
                  <button onClick={cancelEdit}>Cancel</button>
                </div>
              ) : (
                <div>
                  <div style={{ fontWeight: task.completed ? "normal" : "600", textDecoration: task.completed ? "line-through" : "none" }}>
                    {task.title}
                  </div>
                  <small style={{ color: "#555" }}>{task.category || "General"} • {new Date(task.createdAt).toLocaleString()}</small>
                </div>
              )}
            </div>
            <button onClick={() => startEdit(task)}>Edit</button>
            <button onClick={() => handleDelete(task._id)} style={{ color: "red" }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
