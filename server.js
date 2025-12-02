import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URL = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/todos", todoRoutes);
app.get("/helo", (req, res) => {
  res.send("hello");
});

// MongoDB Connection + Server Start
mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => console.error("❌ DB connection error:", err));
