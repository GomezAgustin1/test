import express from "express";
import taskRouter from "./modules/tasks/router.js";

const app = express();

app.use(express.json());
app.use("/tasks", taskRouter);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
