
const Task = require('../models/Task');

// POST API - Create Task
const createTask = async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            user: req.user.id
        });

        res.status(201).json({
            msg: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// POST API - Create Multiple Tasks
const createMultipleTasks = async (req, res, next) => {
    try {
        const tasksWithUser = req.body.map(task => ({
            ...task,
            user: req.user.id
        }));

        const tasks = await Task.insertMany(tasksWithUser);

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
        const tasks = await Task.find({
            user: req.user.id
        });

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
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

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
        const { title, description, status, priority } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            { title, description, status, priority },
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
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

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
    createMultipleTasks,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
