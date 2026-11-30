
const express = require('express');
const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    createMultipleTasks,
    deleteTask
} = require('../controllers/taskControllers');

// Create single task
router.post('/create', createTask);

// Get all tasks
router.get('/', getTasks);

// Get task by ID
router.get('/:id', getTaskById);

// Update task
router.put('/:id', updateTask);

// Create multiple tasks
router.post('/multiple', createMultipleTasks);

// Delete task
router.delete('/:id', deleteTask);

module.exports = router;
