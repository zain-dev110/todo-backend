import express from "express";
import dbConnection from "../config/dbConfig.js";
import {
  addTask,
  addTasks,
  deleteTasks,
  updateTasks,
  updateTask,
  getAll,
  tasksData,
  deleteApi,
  addTasksApi,
} from "../controllers/todo.controller.js";

dbConnection();
const router = express.Router();
router.use(express.urlencoded({ extended: true }));
router.use(express.json());

router.get("/tasks", getAll);
router.get("/tasks-api", tasksData);
router.post("/add", addTasks);
router.get("/addTask", addTask);
router.get("/delete/:id", deleteTasks);
router.delete("/delete/:id", deleteApi);
router.get("/update/:id", updateTask);
router.post("/update/:id", updateTasks);

export default router;
