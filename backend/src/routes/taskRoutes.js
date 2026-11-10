const express = require('express');
const router = express.Router();

const {
  getTasks,
  getTaskById,
  createTask,
  reorderTasks,
  updateTask,
  toggleTask,
  deleteTask,
  deleteCompletedTasks,
  getTaskStats,
  exportTasks,
} = require('../controllers/taskController');

const {
  validateTaskCreate,
  validateTaskUpdate,
  validateTaskId,
  validateReorder,
  validateTaskQuery,
} = require('../middleware/validate');

// ==========================================
// Static & Special Routes (MUST be defined BEFORE /:id)
// ==========================================

// @route   GET /api/tasks/stats
// @desc    Dashboard statistics (total, completed, pending, completionRate, pending priority breakdown)
router.get('/stats', getTaskStats);

// @route   GET /api/tasks/export
// @desc    Download all tasks as JSON file attachment
router.get('/export', exportTasks);

// @route   PUT /api/tasks/reorder
// @desc    Update order of tasks by providing full array of ordered IDs
router.put('/reorder', validateReorder, reorderTasks);

// @route   DELETE /api/tasks/completed
// @desc    Delete all completed tasks
router.delete('/completed', deleteCompletedTasks);

// ==========================================
// Collection Routes
// ==========================================

// @route   GET /api/tasks
// @desc    Get all tasks with optional filters (status, search, priority) sorted by order
router.get('/', validateTaskQuery, getTasks);

// @route   POST /api/tasks
// @desc    Create a new task placed at top of list
router.post('/', validateTaskCreate, createTask);

// ==========================================
// Parameterized /:id Routes
// ==========================================

// @route   PATCH /api/tasks/:id/toggle
// @desc    Toggle task completion status
router.patch('/:id/toggle', validateTaskId, toggleTask);

// @route   GET /api/tasks/:id
// @desc    Get single task by ID
router.get('/:id', validateTaskId, getTaskById);

// @route   PATCH /api/tasks/:id
// @desc    Update task fields (text, priority, completed)
router.patch('/:id', validateTaskUpdate, updateTask);

// @route   DELETE /api/tasks/:id
// @desc    Delete a single task by ID
router.delete('/:id', validateTaskId, deleteTask);

module.exports = router;
