const express = require('express');
const Task = require('../models/Task');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');


// CREATE a new task
router.post('/', async (req, res) => {
  console.log("POST /tasks hit");
  console.log("Request body:", req.body);

  try {
    const { title, description, status } = req.body;

    const newTask = new Task({
      title,
      description,
      status: status || "pending" // default if not provided
    });

    await newTask.save();
    res.status(201).json(newTask);

  } catch (error) {
    console.log("Mongoose Error:", error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// GET all tasks
router.get('/', async (req, res) => {

  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// UPDATE task (title, description, OR status)
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status },
      { new: true }
    );

    res.status(200).json(updatedTask);

  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// GET a single task by ID
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});


// DELETE a task
router.delete('/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

module.exports = router;
