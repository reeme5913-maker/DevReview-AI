const express = require("express");
const snippetRoutes = require("./src/routes/snippetRoutes");
const reviewRoutes = require("./src/routes/reviewRoutes");
const connectDB = require("./src/config/database");

const app = express();
const PORT = 5000;

app.use(express.json());

// Main Route
app.get("/", (req, res) => {
  res.send("Welcome to DevReview AI Backend!");
});

// Health Check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevReview AI API is running",
    status: "OK",
  });
});

// Snippets Routes
app.use("/api/snippets", snippetRoutes);
app.use("/api/review", reviewRoutes);

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// Start Server After Database Connection
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`DevReview AI server running on port ${PORT}`);
  });
};

startServer();
