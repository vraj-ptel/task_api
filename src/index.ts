import dotenv from "dotenv";
dotenv.config({
  path: ".env",
});
import express from "express";
import morgan from "morgan";
import cors from "cors";
import connectDB from "./config/db";
import { Request, Response, NextFunction } from "express";
import authRoutes from "./routes/authRoutes";
import taskRoutes from "./routes/taskRoutes";

const app = express();
connectDB();
// app.use(morgan("dev"));
app.use(express.json());
app.use(cors({ origin: [process.env.FRONTEND_URL!] }));

app.get("/", (req, res) => {
  res.json({ message: "Task Management API is running" });
});
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// error handler route
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Server error" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
