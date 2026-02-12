const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
    getTasks,
    getAddTaskForm,
    createTask,
    getEditTaskForm,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

router.use(protect);

router.get('/', getTasks);
router.get('/new', getAddTaskForm);
router.post('/', createTask);
router.get('/:id/edit', getEditTaskForm);
router.post('/:id', updateTask);
router.post('/:id/delete', deleteTask);

module.exports = router;
