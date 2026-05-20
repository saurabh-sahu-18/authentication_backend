const express = require("express");
const router = express.Router();
const Todo = require("../models/todo.js");

router.get("/:id", async (req, res) => {
  try {
    const todo = await Todo.find({ user: req.params.id });
    res.status(200).json(todo);
  } catch (err) {
    console.log(err);
    res.status(400).json({ message: "error in get userRoutes" });
  }
});

router.post("/", async (req, res) => {
  try {
    const task = await Todo.create({
      name: req.body.name,
      status: req.body.status,
      user: req.user.id,
    });

    res.status(201).json({ message: "Task create successfully", task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "error in todo post" });
  }
});

module.exports = router;
