import express from "express";
import { registerUser, loginUser, getUsers, getUserById } from "../controllers/userController.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Test routes (you might want to protect these in production)
router.get("/", getUsers);
router.get("/:id", getUserById);

export default router;