import { expect } from "chai";
import axios from "axios";
import Task from "../../src/models/tasks.js";
import dbConnection from "../../src/config/dbConfig.js";

describe("Todo Test Suite", () => {
  beforeEach(async function () {
    dbConnection();

    const res = await axios.get("http://localhost:9000/v1/tasks-api");
    this.todoData = res.data[0];
  });
  describe("get-todos", function () {
    it("It should return all tasks", async function () {
      const res = await axios.get("http://localhost:9000/v1/tasks-api");
      const data = res.data;

      expect(data[0].title).to.be.string;
      expect(data[0].description).to.be.string;
      expect(res.status).to.be.equal(200);
    });
  });

  describe("create-todos", function () {
    it("It should create todo tasks", async function () {
      const newTask = {
        title: "Learning Tests",
        description: "learn test what matters",
      };

      const res = await axios.post(
        "http://localhost:9000/v1/add?format=json",
        newTask,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        },
      );
      const data = res.data;

      expect(data.data.title).to.be.equal(newTask.title);
      expect(data.data.description).to.be.equal(newTask.description);
      expect(res.status).to.be.equal(201);
    });

    it("should redirect for browser requests", async () => {
      const newTask = {
        title: "Learnig",
        description: "learn test what matters",
      };
      const response = await axios.post(
        "http://localhost:9000/v1/add",
        newTask,
      );

      expect(response.status).to.be.equal(200);
    });
  });

  describe("Update todos", function () {
    it("It should update todo task", async function () {
      const updateData = {
        title: "learning Tests",
        description: this.todoData.description || "start learning",
      };
      const res = await axios.post(
        `http://localhost:9000/v1/update/${this.todoData._id}`,
        updateData,
      );
      const result = await axios.get("http://localhost:9000/v1/tasks-api");
      const updatedData = result.data[0];

      expect(updatedData.title).to.equal(updateData.title);
      expect(updatedData.description).to.equal(updateData.description);
      expect(res.status).to.be.equal(200);
    });
  });

  describe("delete testing", function () {
    it("It should delete todo task", async function () {
      try {
        this.timeout(30000);
        let id = this.todoData._id;
        console.log("ID:", id);

        let check = await Task.findById(id);
        console.log(
          "check for task:",
          check ? "Task found!" : "Task not found!",
        );
        const delRes = await axios.delete(
          `http://localhost:9000/v1/delete/${id}`,
        );
        console.log("Delete response:", delRes.data);

        expect(delRes.status).to.be.equal(200);
        expect(delRes.data.message).to.include("deleted");

        let verifyDeleted = await Task.findById(id);
        console.log(
          "After deletion - task exists:",
          verifyDeleted ? "Yes" : "No",
        );
      } catch (error) {
        console.error("Error:", error.message);
        if (error.response) {
          console.error("Response status:", error.response.status);
          console.error("Response data:", error.response.data);
        }
        throw error;
      }
    });
  });
});
