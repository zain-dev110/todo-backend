import express from "express";
import dotenv from "dotenv";
import todoRoutes from "./src/route/todo.routes.js";
import dbConnection from "./src/config/dbConfig.js";

const app = express();
dotenv.config();
app.use(express.json());
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));
const PORT = process.env.PORT;
dbConnection();

app.use("/v1", todoRoutes);

app.listen(PORT, () => {
  console.log(`App listening on PORT:${PORT}`);
});
