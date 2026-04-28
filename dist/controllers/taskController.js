"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTask = exports.getTasks = exports.deleteTask = exports.createTask = void 0;
const express_validator_1 = require("express-validator");
const Task_1 = __importDefault(require("../models/Task"));
const createTask = async (req, res) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
    }
    const { title, description, status } = req.body;
    try {
        const task = await Task_1.default.create({
            // @ts-ignore
            userId: req.user._id,
            title,
            description,
            status: status || "todo",
        });
        return res.status(201).json(task);
    }
    catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
};
exports.createTask = createTask;
// GET /api/tasks
const getTasks = async (req, res) => {
    try {
        // @ts-ignore
        const filter = { userId: req.user._id };
        // filter by status 
        const statusQuery = req.query.status;
        if (statusQuery) {
            const allowed = ["todo", "in-progress", "done"];
            if (!allowed.includes(statusQuery)) {
                return res.status(400).json({ error: "Invalid status filter" });
            }
            filter.status = statusQuery;
        }
        // Optional: pagination (?page=1&limit=10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        // Optional: sort by createdAt (?sort=asc|desc)
        const sortOrder = req.query.sort === "asc" ? 1 : -1;
        const [tasks, total] = await Promise.all([
            Task_1.default.find(filter).sort({ createdAt: sortOrder }).skip(skip).limit(limit),
            Task_1.default.countDocuments(filter),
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
    }
    catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
};
exports.getTasks = getTasks;
// PUT /api/tasks/:id
const updateTask = async (req, res) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
    }
    try {
        const task = await Task_1.default.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }
        // @ts-ignore
        if (task.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "Forbidden" });
        }
        const { title, description, status } = req.body;
        if (title !== undefined)
            task.title = title;
        if (description !== undefined)
            task.description = description;
        if (status !== undefined)
            task.status = status;
        await task.save();
        return res.status(200).json(task);
    }
    catch (error) {
        // Narrow unknown error before accessing properties
        if (error instanceof Error && error.name === "CastError") {
            return res.status(400).json({ error: "Invalid task ID" });
        }
        return res.status(500).json({ error: "Server error" });
    }
};
exports.updateTask = updateTask;
// DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
    try {
        const task = await Task_1.default.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }
        // @ts-ignore
        if (task.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "Forbidden" });
        }
        await task.deleteOne();
        return res.status(200).json({ message: "Task deleted successfully" });
    }
    catch (error) {
        // Narrow unknown error before accessing properties
        if (error instanceof Error && error.name === "CastError") {
            return res.status(400).json({ error: "Invalid task ID" });
        }
        return res.status(500).json({ error: "Server error" });
    }
};
exports.deleteTask = deleteTask;
//# sourceMappingURL=taskController.js.map