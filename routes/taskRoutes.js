const express = require("express");
const { createTask, getTasks, updateTask, deleteTask } = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createTask);     // Create Task
router.get("/", authMiddleware, getTasks);        // Get User's Tasks
router.put("/:id", authMiddleware, updateTask);   // Update Task
router.delete("/:id", authMiddleware, deleteTask); // Delete Task

module.exports = router;
