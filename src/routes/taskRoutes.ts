import express from "express";
import { body } from "express-validator";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// All routes protected
router.use(protect);

router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("status")
      .optional()
      .isIn(["todo", "in-progress", "done"])
      .withMessage("Status must be todo, in-progress, or done"),
  ],
  createTask,
);

router.get("/", getTasks);

router.put(
  "/:id",
  [
    body("title")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Title cannot be empty"),
    body("status")
      .optional()
      .isIn(["todo", "in-progress", "done"])
      .withMessage("Status must be todo, in-progress, or done"),
  ],
  updateTask,
);

router.delete("/:id", deleteTask);

export default router;
