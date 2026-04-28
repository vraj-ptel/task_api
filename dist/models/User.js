"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const mongoose_1 = __importDefault(require("mongoose"));
const userSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
    },
    password_hash: {
        type: String,
        required: true,
    },
}, { timestamps: { createdAt: "createdAt", updatedAt: false } });
// Hash password before saving
userSchema.pre("save", async function (next) {
    if (!this.isModified("password_hash"))
        return;
    this.password_hash = await bcryptjs_1.default.hash(this.password_hash, 10);
});
// Compare entered password with hash
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcryptjs_1.default.compare(enteredPassword, this.password_hash);
};
exports.default = mongoose_1.default.model("User", userSchema);
//# sourceMappingURL=User.js.map