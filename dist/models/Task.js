"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const taskSchema = new mongoose_1.default.Schema({
    userId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },
    description: {
        type: String,
        trim: true,
        default: "",
    },
    status: {
        type: String,
        enum: {
            values: ["todo", "in-progress", "done"],
            message: "Status must be todo, in-progress, or done",
        },
        default: "todo",
    },
}, { timestamps: { createdAt: "createdAt", updatedAt: false } });
exports.default = mongoose_1.default.model("Task", taskSchema);
//# sourceMappingURL=Task.js.map