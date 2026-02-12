const Task = require('../models/Task');
const Category = require('../models/Category');

exports.getTasks = async (req, res) => {
    try {
        let tasks;
        if (req.user.role === 'admin' && req.query.filter !== 'mine') {
            tasks = await Task.find().populate('user', 'username');
        } else {
            tasks = await Task.find({ user: req.user.id });
        }
        res.render('taskList', { tasks, user: req.user });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getAddTaskForm = async (req, res) => {
    res.render('taskForm', { task: null, user: req.user });
};

exports.createTask = async (req, res) => {
    try {
        await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            user: req.user.id
        });
        res.redirect('/tasks');
    } catch (err) {
        console.error(err);
        res.redirect('/tasks/new');
    }
};

exports.getEditTaskForm = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).send('Task not found');
        }

        if (req.user.role !== 'admin' && task.user.toString() !== req.user.id) {
            return res.redirect('/tasks');
        }

        res.render('taskForm', { task, user: req.user });
    } catch (err) {
        console.error(err);
        res.redirect('/tasks');
    }
};

exports.updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).send('Task not found');
        }

        if (req.user.role !== 'admin' && task.user.toString() !== req.user.id) {
            return res.redirect('/tasks');
        }

        task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.redirect('/tasks');
    } catch (err) {
        console.error(err);
        res.redirect('/tasks');
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).send('Task not found');
        }

        if (req.user.role !== 'admin' && task.user.toString() !== req.user.id) {
            return res.redirect('/tasks');
        }

        await task.deleteOne();
        res.redirect('/tasks');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};
