import express from "express";
import dbConnection from "../config/dbConfig.js";
import {
  addTask,
  addTasks,
  deleteTasks,
  updateTasks,
  updateTask,
  getAll,
} from "../controllers/todo.controller.js";

dbConnection();
const router = express.Router();
router.use(express.urlencoded({ extended: true }));
router.use(express.json());

router.get("/tasks", getAll);
router.post("/add", addTasks);
router.get("/addTask", addTask);
router.get("/delete/:id", deleteTasks);
router.get("/update/:id", updateTask);
router.post("/update/:id", updateTasks);

export default router;
