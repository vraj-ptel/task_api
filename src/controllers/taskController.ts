import { Request, Response } from "express";
import { validationResult } from "express-validator";
import Task from "../models/Task";
import { AuthRequest } from "../types/auth";  
const createTask = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { title, description, status } = req.body;

  try {
    const task = await Task.create({
      // @ts-ignore
      userId: req.user!._id,
      title,
      description,
      status: status || "todo",
    });

    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
};

// GET /api/tasks
const getTasks = async (req: AuthRequest, res: Response) => {
  try {
    
    // @ts-ignore
    const filter: Record<string, unknown> = { userId: req.user!._id };

    // filter by status 
    const statusQuery = req.query.status as string | undefined;
    if (statusQuery) {
      const allowed = ["todo", "in-progress", "done"];
      if (!allowed.includes(statusQuery)) {
        return res.status(400).json({ error: "Invalid status filter" });
      }
      filter.status = statusQuery;
    }

    // Optional: pagination (?page=1&limit=10)
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Optional: sort by createdAt (?sort=asc|desc)
    const sortOrder = req.query.sort === "asc" ? 1 : -1;

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: sortOrder }).skip(skip).limit(limit),
      Task.countDocuments(filter),
    ]);

    return res.status(200).json({
      tasks,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
};

// PUT /api/tasks/:id
const updateTask = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    // @ts-ignore
    if (task.userId.toString() !== req.user!._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const { title, description, status } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    await task.save();

    return res.status(200).json(task);
  } catch (error) {
    // Narrow unknown error before accessing properties
    if (error instanceof Error && error.name === "CastError") {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    return res.status(500).json({ error: "Server error" });
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    // @ts-ignore
    if (task.userId.toString() !== req.user!._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await task.deleteOne();

    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    // Narrow unknown error before accessing properties
    if (error instanceof Error && error.name === "CastError") {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    return res.status(500).json({ error: "Server error" });
  }
};

export { createTask, deleteTask, getTasks, updateTask };
