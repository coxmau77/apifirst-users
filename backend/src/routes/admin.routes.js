import express from "express";
import {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/admin.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";

const router = express.Router();

router.get("/users", authenticate, authorize("admin", "super"), getAllUsers);
router.post("/users", authenticate, authorize("admin", "super"), createUser);
router.put("/users/:id", authenticate, authorize("admin", "super"), updateUser);
router.delete("/users/:id", authenticate, authorize("super"), deleteUser); // Only super can delete

export default router;
