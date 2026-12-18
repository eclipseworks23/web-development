const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL; // Atlas connection string, kept in .env

// Middleware: read JSON bodies and serve the website
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Shape of each message stored in MongoDB
const Message = mongoose.model("Message", new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, maxlength: 200, match: /^\S+@\S+\.\S+$/ },
  message: { type: String, required: true, trim: true, maxlength: 1000 }
}, { timestamps: true }));

// Send the project list
app.get("/api/projects", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "projects.json"));
});

// Save a contact form message
app.post("/api/contact", async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database is not connected" });
  }
  try {
    const { name, email, message } = req.body || {};
    await Message.create({ name, email, message });
    res.status(201).json({ success: true });
  } catch (error) {
    const isInvalid = error.name === "ValidationError";
    res.status(isInvalid ? 400 : 500).json({ error: isInvalid ? "Invalid form data" : "Could not save message" });
  }
});

if (MONGO_URL) {
  mongoose.connect(MONGO_URL, { dbName: "portfolio" })
    .then(() => console.log("Connected to MongoDB Atlas"))
    .catch((error) => console.log("MongoDB not connected:", error.message));
} else {
  console.log("MONGO_URL is missing. Add it to .env to save contact messages.");
}

app.listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
