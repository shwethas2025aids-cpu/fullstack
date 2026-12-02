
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
const { protect } = require('../middleware/authMiddleware');

// Create single task
router.post('/create', protect, createTask);

// Get all tasks
router.get('/', protect,getTasks);

// Get task by ID
router.get('/:id', protect,getTaskById);

// Update task
router.put('/:id', protect,updateTask);

// Create multiple tasks
router.post('/multiple', protect,createMultipleTasks);

// Delete task
router.delete('/:id', protect,deleteTask);

module.exports = router;
