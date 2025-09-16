import express from "express";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// Security middlewares
app.use(helmet());
app.use(mongoSanitize());

// Body parsing
app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.json({ message: "Users API is running" });
});

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
