const { body, param, query, validationResult } = require('express-validator');

/**
 * Middleware that checks express-validator results and sends a formatted 400 response
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
      value: err.value,
    }));

    return res.status(400).json({
      success: false,
      message: formattedErrors[0].message,
      errors: formattedErrors,
    });
  }
  next();
};

/**
 * Validation rules for creating a task
 */
const validateTaskCreate = [
  body('text')
    .trim()
    .notEmpty()
    .withMessage('Task text is required')
    .isLength({ min: 1, max: 200 })
    .withMessage('Task text must be between 1 and 200 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  handleValidationErrors,
];

/**
 * Validation rules for updating a task (PATCH /api/tasks/:id)
 */
const validateTaskUpdate = [
  param('id')
    .isMongoId()
    .withMessage('Invalid task ID format'),
  body('text')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Task text cannot be empty')
    .isLength({ min: 1, max: 200 })
    .withMessage('Task text must be between 1 and 200 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('completed')
    .optional()
    .isBoolean()
    .withMessage('Completed must be a boolean (true or false)'),
  body().custom((value, { req }) => {
    const { text, priority, completed } = req.body;
    if (text === undefined && priority === undefined && completed === undefined) {
      throw new Error('At least one field (text, priority, or completed) is required for update');
    }
    return true;
  }),
  handleValidationErrors,
];

/**
 * Validation rules for single task ID parameter
 */
const validateTaskId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid task ID format'),
  handleValidationErrors,
];

/**
 * Validation rules for reordering tasks (PUT /api/tasks/reorder)
 */
const validateReorder = [
  body('orderedIds')
    .isArray({ min: 1 })
    .withMessage('orderedIds must be a non-empty array of task IDs'),
  body('orderedIds.*')
    .isMongoId()
    .withMessage('Each ID in orderedIds must be a valid task ID'),
  handleValidationErrors,
];

/**
 * Validation rules for querying tasks (GET /api/tasks)
 */
const validateTaskQuery = [
  query('status')
    .optional()
    .isIn(['all', 'pending', 'completed'])
    .withMessage('Status must be all, pending, or completed'),
  query('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  query('search')
    .optional()
    .isString()
    .withMessage('Search query must be a string'),
  handleValidationErrors,
];

module.exports = {
  handleValidationErrors,
  validateTaskCreate,
  validateTaskUpdate,
  validateTaskId,
  validateReorder,
  validateTaskQuery,
};
