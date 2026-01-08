import { taskService } from "../services/taskService.js";

export const taskController = {
  async create(req, res, next) {
    try {
      const task = await taskService.createTask(req.body || {});
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  },

  async list(req, res, next) {
    try {
      const result = await taskService.listTasks(req.query || {});
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const task = await taskService.updateTask(req.params.id, req.body || {});
      res.json(task);
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const result = await taskService.deleteTask(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
