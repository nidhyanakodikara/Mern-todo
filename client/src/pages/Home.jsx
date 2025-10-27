// client/src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import API from "../api";
import AddTask from "../components/AddTask";
import TaskList from "../components/TaskList";
import CategoryFilter from "../components/CategoryFilter";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a task
  const addTask = async (taskData) => {
    try {
      const res = await API.post("/tasks", taskData);
      setTasks(prev => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
      setError("Failed to add task");
    }
  };

  // Update task (edit or toggle completed)
  const updateTask = async (id, updates) => {
    const previous = tasks;
    setTasks(prev => prev.map(t => (t._id === id ? { ...t, ...updates } : t)));
  
    try {
      const res = await API.put(`/tasks/${id}`, updates);
      setTasks(prev => prev.map(t => (t._id === id ? res.data : t)));
    } catch (err) {
      setTasks(previous);
      setError("Failed to update task");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete task");
    }
  };

const fetchCategories = async () => {
  try {
    const res = await API.get("/categories");
    setCategories(res.data.map(c => c.name));
  } catch (err) {
    console.error("Failed to load categories", err);
  }
};

useEffect(() => {
  fetchTasks();
  fetchCategories();
}, []);

return (
  <div>
    <AddTask onAdd={addTask} suggestions={categories} />
    <TaskList tasks={tasks} />
  </div>
);

}
