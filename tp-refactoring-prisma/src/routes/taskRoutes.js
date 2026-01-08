import { Router } from "express";
import { taskController } from "../controllers/taskController.js";

export const taskRoutes = Router();

taskRoutes.post("/tasks", taskController.create);
taskRoutes.get("/tasks", taskController.list);
taskRoutes.patch("/tasks/:id", taskController.update);
taskRoutes.delete("/tasks/:id", taskController.remove);
