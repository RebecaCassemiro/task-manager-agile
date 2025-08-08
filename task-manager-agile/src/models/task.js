export const PRIORITIES = ["low", "medium", "high"];

export class Task {
  constructor({ title, description = "", priority = "medium" }) {
    this.validate({ title, priority });
    this.id = crypto.randomUUID ? crypto.randomUUID() : require('uuid').v4();
    this.title = title.trim();
    this.description = description.trim();
    this.priority = priority;
    this.createdAt = new Date().toISOString();
    this.updatedAt = this.createdAt;
    this.done = false;
  }

  validate({ title, priority }) {
    if (!title || typeof title !== "string" || !title.trim()) {
      throw new Error("Title is required");
    }
    if (!PRIORITIES.includes(priority)) {
      throw new Error("Invalid priority");
    }
  }

  update({ title, description, priority, done }) {
    if (title !== undefined) {
      if (!title || !String(title).trim()) throw new Error("Title cannot be empty");
      this.title = String(title).trim();
    }
    if (description !== undefined) this.description = String(description).trim();
    if (priority !== undefined) {
      if (!PRIORITIES.includes(priority)) throw new Error("Invalid priority");
      this.priority = priority;
    }
    if (done !== undefined) this.done = Boolean(done);
    this.updatedAt = new Date().toISOString();
  }
}
