const express = require('express');
const router = express.Router();
const { readJSONFile, writeJSONFile } = require('../utils/readwrite');
const path = require('path');
const FILE_PATH = path.join(__dirname, '../../data/tasks.json');

router.get('/', async (req, res) => {
  const searchQuery = req.query.search;
  const statusQuery = req.query.status;
  const tasks = await readJSONFile(FILE_PATH);
  let filteredTasks = tasks.list;
  // Search in tasks by title or description
  if (searchQuery) {
    filteredTasks = filteredTasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filteredTasks.length === 0) {
      return res.status(404).json({ message: 'No tasks found matching the search query' });
    }
  }
  // Filter tasks by status
  if (statusQuery) {
    filteredTasks = filteredTasks.filter(task => task.status === statusQuery);
    if (!tasks.statusList.includes(statusQuery)){
      return res.status(400).json({ message: 'Invalid status query parameter' });
    }else if (filteredTasks.length === 0) {
      return res.status(404).json({ message: 'No tasks found with the specified status' });
    }
  }
  // Filter tasks by priority
  const priorityQuery = req.query.priority;
  if (priorityQuery) {
    filteredTasks = filteredTasks.filter(task => task.priority === priorityQuery);
    if (!tasks.priorityList.includes(priorityQuery)){
      return res.status(400).json({ message: 'Invalid priority query parameter' });
    }else if (filteredTasks.length === 0) {
      return res.status(404).json({ message: 'No tasks found with the specified priority' });
    }
  }
  res.json(filteredTasks);
});

router.post('/', async (req, res) => {
  const tasks = await readJSONFile(FILE_PATH);
  const newTaskId = tasks.nextId;
  const newTask = {
    id: newTaskId,
    title: req.body.title,
    description: req.body.description,
    status: "awaiting-assignment",
    priority: req.body.priority || "medium",
    assignedTo: []
  };
  tasks.list.push(newTask);
  tasks.nextId = newTaskId + 1;
  await writeJSONFile(FILE_PATH, tasks);
  res.status(201).json(newTask);
});

router.get('/:id', async (req, res) => {
  const tasks = await readJSONFile(FILE_PATH);
  const task = tasks.list.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(task);
});

router.put('/:id', async (req, res) => {
  const tasks = await readJSONFile(FILE_PATH);
  const task = tasks.list.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.status = req.body.status || task.status;
  task.priority = req.body.priority || task.priority;
  task.assignedTo = req.body.assignedTo || task.assignedTo;
  await writeJSONFile(FILE_PATH, tasks);
  res.json(task);
});

router.delete('/:id', async (req, res) => {
  const tasks = await readJSONFile(FILE_PATH);
  const taskIndex = tasks.list.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }
  const [deletedTask] = tasks.list.splice(taskIndex, 1);
  await writeJSONFile(FILE_PATH, tasks);
  res.json(deletedTask);
});

module.exports = router;
