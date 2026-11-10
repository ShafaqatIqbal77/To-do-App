const Task = require('../models/Task');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * Escapes special characters for safe regular expression querying
 * @param {string} string 
 * @returns {string}
 */
const escapeRegex = (string) => {
  return string.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
};

/**
 * @desc    Get all tasks with optional filtering by status, priority, and text search
 * @route   GET /api/tasks?status=all|pending|completed&search=&priority=
 * @access  Public
 */
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search } = req.query;
  const filter = {};

  // Status filter
  if (status === 'completed') {
    filter.completed = true;
  } else if (status === 'pending') {
    filter.completed = false;
  }
  // status === 'all' or undefined matches all tasks

  // Priority filter
  if (priority && ['low', 'medium', 'high'].includes(priority)) {
    filter.priority = priority;
  }

  // Case-insensitive search on text with escaped regex
  if (search && search.trim() !== '') {
    filter.text = { $regex: new RegExp(escapeRegex(search.trim()), 'i') };
  }

  // Sorted by order ascending, with fallback to createdAt descending
  const tasks = await Task.find(filter).sort({ order: 1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

/**
 * @desc    Get single task by ID
 * @route   GET /api/tasks/:id
 * @access  Public
 */
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `Task not found with ID: ${req.params.id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

/**
 * @desc    Create a new task placed at top of list (order = min order - 1 or 0)
 * @route   POST /api/tasks
 * @access  Public
 */
const createTask = asyncHandler(async (req, res) => {
  const { text, priority } = req.body;

  // Determine order: lowest current order - 1, or 0 if list is empty
  const minTask = await Task.findOne().sort({ order: 1 }).select('order');
  const newOrder = minTask !== null && typeof minTask.order === 'number' ? minTask.order - 1 : 0;

  const task = await Task.create({
    text: text.trim(),
    priority: priority || 'medium',
    order: newOrder,
  });

  res.status(201).json({
    success: true,
    data: task,
  });
});

/**
 * @desc    Reorder tasks based on ordered array of IDs
 * @route   PUT /api/tasks/reorder
 * @access  Public
 */
const reorderTasks = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;

  // Check for duplicates in orderedIds
  const uniqueIds = new Set(orderedIds);
  if (uniqueIds.size !== orderedIds.length) {
    return res.status(400).json({
      success: false,
      message: 'orderedIds array must not contain duplicate IDs',
    });
  }

  // Verify all IDs exist in the database
  const existingCount = await Task.countDocuments({ _id: { $in: orderedIds } });
  if (existingCount !== orderedIds.length) {
    return res.status(400).json({
      success: false,
      message: 'One or more task IDs do not exist in the database',
    });
  }

  // Execute bulkWrite to update order according to array index
  const bulkOps = orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id },
      update: { $set: { order: index } },
    },
  }));

  await Task.bulkWrite(bulkOps);

  // Return the full updated task list sorted by order
  const updatedTasks = await Task.find().sort({ order: 1 });

  res.status(200).json({
    success: true,
    count: updatedTasks.length,
    data: updatedTasks,
  });
});

/**
 * @desc    Update task details (text, priority, completed)
 * @route   PATCH /api/tasks/:id
 * @access  Public
 */
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `Task not found with ID: ${req.params.id}`,
    });
  }

  if (req.body.text !== undefined) {
    task.text = req.body.text.trim();
  }
  if (req.body.priority !== undefined) {
    task.priority = req.body.priority;
  }
  if (req.body.completed !== undefined) {
    task.completed = req.body.completed;
  }

  await task.save();

  res.status(200).json({
    success: true,
    data: task,
  });
});

/**
 * @desc    Toggle task completion status
 * @route   PATCH /api/tasks/:id/toggle
 * @access  Public
 */
const toggleTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `Task not found with ID: ${req.params.id}`,
    });
  }

  task.completed = !task.completed;
  await task.save();

  res.status(200).json({
    success: true,
    data: task,
  });
});

/**
 * @desc    Delete single task by ID
 * @route   DELETE /api/tasks/:id
 * @access  Public
 */
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `Task not found with ID: ${req.params.id}`,
    });
  }

  res.status(200).json({
    success: true,
    message: 'Task deleted',
    id: req.params.id,
  });
});

/**
 * @desc    Delete all completed tasks
 * @route   DELETE /api/tasks/completed
 * @access  Public
 */
const deleteCompletedTasks = asyncHandler(async (req, res) => {
  const result = await Task.deleteMany({ completed: true });

  res.status(200).json({
    success: true,
    message: `Successfully deleted ${result.deletedCount} completed task(s)`,
    deletedCount: result.deletedCount,
  });
});

/**
 * @desc    Get task dashboard statistics
 * @route   GET /api/tasks/stats
 * @access  Public
 */
const getTaskStats = asyncHandler(async (req, res) => {
  const total = await Task.countDocuments();
  const completed = await Task.countDocuments({ completed: true });
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Priority counts must be for PENDING tasks only (matching the frontend dashboard)
  const [high, medium, low] = await Promise.all([
    Task.countDocuments({ priority: 'high', completed: false }),
    Task.countDocuments({ priority: 'medium', completed: false }),
    Task.countDocuments({ priority: 'low', completed: false }),
  ]);

  const statsPayload = {
    total,
    completed,
    pending,
    completionRate,
    priority: {
      high,
      medium,
      low,
    },
  };

  res.status(200).json({
    success: true,
    data: statsPayload,
    ...statsPayload,
  });
});

/**
 * @desc    Export all tasks as downloadable JSON file
 * @route   GET /api/tasks/export
 * @access  Public
 */
const exportTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find().sort({ order: 1 });
  const jsonContent = JSON.stringify(tasks, null, 2);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `tasks-export-${timestamp}.json`;

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.status(200).send(jsonContent);
});

module.exports = {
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
};
