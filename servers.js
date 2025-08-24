const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Serve static files (index.html, CSS, JS) from the project folder
app.use(express.static(path.join(__dirname)));

// Example API endpoint for chatbot
app.post("/api/chat", (req, res) => {
  const userMessage = req.body.message;
  // Temporary bot reply
  res.json({ reply: `🤖 You said: "${userMessage}"` });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
