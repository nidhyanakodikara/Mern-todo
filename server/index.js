// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

const morgan = require("morgan");
app.use(morgan("dev"));

const categoryRoutes = require("./routes/categories");
app.use("/api/categories", categoryRoutes);


app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000"
}));
app.use(express.json()); // parse JSON request bodies

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

  // Routes
const taskRoutes = require("./routes/tasks");
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Hello from Express + MongoDB!");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

