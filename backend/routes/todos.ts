import { Router } from "express";
import Todo from "../models/Todo";
import jwt from "jsonwebtoken";

const router = Router();

// Middleware: verify token
const authMiddleware = (req: any, res: any, next: any) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded: any = jwt.verify(token, "secret123");
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

// Create Todo
router.post("/", authMiddleware, async (req, res) => {
  const todo = new Todo({ userId: req.userId, text: req.body.text });
  await todo.save();
  res.json(todo);
});

// Get Todos
router.get("/", authMiddleware, async (req, res) => {
  const todos = await Todo.find({ userId: req.userId });
  res.json(todos);
});

// Update Todo
router.put("/:id", authMiddleware, async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text, completed: req.body.completed },
    { new: true }
  );
  res.json(todo);
});

// Delete Todo
router.delete("/:id", authMiddleware, async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ msg: "Todo deleted" });
});

export default router;
