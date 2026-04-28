"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_validator_1 = require("express-validator");
const taskController_1 = require("../controllers/taskController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
// All routes protected
router.use(authMiddleware_1.protect);
router.post("/", [
    (0, express_validator_1.body)("title").trim().notEmpty().withMessage("Title is required"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(["todo", "in-progress", "done"])
        .withMessage("Status must be todo, in-progress, or done"),
], taskController_1.createTask);
router.get("/", taskController_1.getTasks);
router.put("/:id", [
    (0, express_validator_1.body)("title")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Title cannot be empty"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(["todo", "in-progress", "done"])
        .withMessage("Status must be todo, in-progress, or done"),
], taskController_1.updateTask);
router.delete("/:id", taskController_1.deleteTask);
exports.default = router;
//# sourceMappingURL=taskRoutes.js.map