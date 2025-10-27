// AddTask.jsx (modified)
import React, { useState } from "react";

export default function AddTask({ onAdd, suggestions = [] }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onAdd({ title: title.trim(), category: category.trim() || "General" });
    setTitle("");
    setCategory("");
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Add a task..." style={{ flex: 1, padding: "0.5rem" }} />
      <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: 160, padding: "0.5rem" }}>
        <option value="">Choose category (optional)</option>
        {suggestions.map(s => <option key={s} value={s}>{s}</option>)}
        <option value="General">General</option>
      </select>
      <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Or type new category" style={{ width: 160, padding: "0.5rem" }} />
      <button type="submit" style={{ padding: "0.5rem 1rem" }}>Add</button>
    </form>
  );
}
