import express from "express";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import OpenApiValidator from "express-openapi-validator";
import authRoutes from "./src/routes/auth.routes.js";
import usersRoutes from "./src/routes/users.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Security middlewares
app.use(helmet());
app.use(mongoSanitize());

// Body parsing
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, "..", "frontend")));

// OpenAPI validation
app.use(
  OpenApiValidator.middleware({
    apiSpec: path.join(__dirname, "..", "openapi.yaml"),
  })
);

// Auth routes
app.use("/api/auth", authRoutes);

// Users routes
app.use("/api/users", usersRoutes);

// Admin routes
app.use("/api/admin", adminRoutes);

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
    console.log(`Server running on port ${PORT}: http://localhost:${PORT}`);
  });
});
