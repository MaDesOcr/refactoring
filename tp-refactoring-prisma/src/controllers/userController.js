import { userService } from "../services/userService.js";

export const userController = {
  async create(req, res, next) {
    try {
      const user = await userService.createUser(req.body || {});
      res.status(201).json(user);
    } catch (err) {
      next(err);
    }
  },

  async list(req, res, next) {
    try {
      const result = await userService.listUsers({ search: req.query.search });
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const result = await userService.getUserWithStats(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const result = await userService.deleteUser(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
