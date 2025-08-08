import request from "supertest";
import app from "../src/index.js";

describe("Task API", () => {
  let created;

  it("should create a task", async () => {
    const res = await request(app).post("/tasks").send({
      title: "Estudar Jest",
      description: "Criar testes para API",
      priority: "high"
    });
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.priority).toBe("high");
    created = res.body;
  });

  it("should list tasks (all)", async () => {
    const res = await request(app).get("/tasks");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("should filter tasks by priority", async () => {
    const res = await request(app).get("/tasks").query({ priority: "high" });
    expect(res.status).toBe(200);
    expect(res.body.every(t => t.priority === "high")).toBe(true);
  });

  it("should update a task", async () => {
    const res = await request(app).put(`/tasks/${created.id}`).send({ done: true, priority: "medium" });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);
    expect(res.body.priority).toBe("medium");
  });

  it("should delete a task", async () => {
    const res = await request(app).delete(`/tasks/${created.id}`);
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
