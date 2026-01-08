import express from "express";
import { logger } from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { healthRoutes } from "./routes/healthRoutes.js";
import { userRoutes } from "./routes/userRoutes.js";
import { taskRoutes } from "./routes/taskRoutes.js";

export const createApp = () => {
  const app = express();

  app.use(express.json());
  app.use(logger);

  app.use(healthRoutes);
  app.use(userRoutes);
  app.use(taskRoutes);

  // 404 simple
  app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use(errorHandler);

  return app;
};
