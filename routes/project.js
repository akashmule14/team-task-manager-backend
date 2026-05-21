import express from "express";
import Project from "../models/Project.js";
import Task from "../models/Task.js";
import { authMiddleware, adminMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Create Project (Admin only)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  const { name, description } = req.body;
  try {
    const project = new Project({ name, description, createdBy: req.user.id });
    await project.save();
    res.json({ message: "Project created", project });
  } catch (err) {
    res.status(400).json({ message: "Error creating project", error: err.message });
  }
});

// Get All Projects
router.get("/", authMiddleware, async (req, res) => {
  try {
    const projects = await Project.find().populate("createdBy", "name email");
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects", error: err.message });
  }
});

// Assign Task to Project (Admin only)
router.post("/:projectId/tasks", authMiddleware, adminMiddleware, async (req, res) => {
  const { title, description, assignedTo } = req.body;
  try {
    const task = new Task({ title, description, assignedTo, project: req.params.projectId });
    await task.save();
    res.json({ message: "Task assigned", task });
  } catch (err) {
    res.status(400).json({ message: "Error assigning task", error: err.message });
  }
});

export default router;
