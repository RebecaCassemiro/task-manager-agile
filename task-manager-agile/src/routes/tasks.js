import express from "express";
import { Task, PRIORITIES } from "../models/task.js";

export function createTasksRouter() {
  const router = express.Router();

  /** simple in-memory storage for the POC */
  const tasks = [];

  router.get("/", (req, res) => {
    const { priority } = req.query;
    let results = tasks;
    if (priority) {
      if (!PRIORITIES.includes(priority)) {
        return res.status(400).json({ error: "Invalid priority" });
      }
      results = tasks.filter(t => t.priority === priority);
    }
    res.json(results);
  });

  router.post("/", (req, res) => {
    try {
      const task = new Task(req.body || {});
      tasks.push(task);
      res.status(201).json(task);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.get("/:id", (req, res) => {
    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: "Not found" });
    res.json(task);
  });

  router.put("/:id", (req, res) => {
    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: "Not found" });
    try {
      task.update(req.body || {});
      res.json(task);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.delete("/:id", (req, res) => {
    const idx = tasks.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Not found" });
    const [removed] = tasks.splice(idx, 1);
    res.json({ ok: true, id: removed.id });
  });

  return router;
}
