import express from "express";
import userRoutes from "./routes/users.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import logger from "./middlewares/logger.middleware.js";

const app = express();

app.use(logger());
app.use(express.json());

app.use("/users", userRoutes);

app.use(errorMiddleware);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
