import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { createTasksRouter } from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ ok: true, name: "Task Manager Agile", version: "1.0.0" });
});

app.use("/tasks", createTasksRouter());

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

export default app;
