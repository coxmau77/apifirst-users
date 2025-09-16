import express from "express";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";

const router = express.Router();

router.get(
  "/profile",
  authenticate,
  authorize("user", "admin", "super"),
  (req, res) => {
    res.json({ user: req.user });
  }
);

export default router;
