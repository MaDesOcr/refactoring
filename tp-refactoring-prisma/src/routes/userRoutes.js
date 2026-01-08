import { Router } from "express";
import { userController } from "../controllers/userController.js";

export const userRoutes = Router();

userRoutes.post("/users", userController.create);
userRoutes.get("/users", userController.list);
userRoutes.get("/users/:id", userController.getById);
userRoutes.delete("/users/:id", userController.remove);
