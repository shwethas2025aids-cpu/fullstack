
const Task = require('../models/Task');

// POST API - Create Task
const createTask = async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            priority
        });

        res.status(201).json({
            msg: "task created",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// POST API - Create Multiple Tasks
const createMultipleTasks = async (req, res, next) => {
    try {
        const tasks = await Task.insertMany(req.body);

        res.status(201).json({
            msg: "Multiple tasks created successfully",
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET API - Get All Tasks
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find();

        res.status(200).json({
            msg: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET API - Get Task By ID
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                msg: "No task matching id"
            });
        }

        res.status(200).json({
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// PUT API - Update Task
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                msg: "No task matching id"
            });
        }

        res.status(200).json({
            msg: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// DELETE API - Delete Task
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                msg: "No task matching id"
            });
        }

        res.status(200).json({
            msg: "Task deleted successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    createMultipleTasks,
    deleteTask
};

