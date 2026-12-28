const Task = require('../models/Task');
const asyncHandler = require('../middleware/asyncHandler');

const STATUS_VALUES = ['pending', 'in_progress', 'completed'];
const PRIORITY_VALUES = ['low', 'medium', 'high'];
const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

const isValidObjectId = (id) => OBJECT_ID_REGEX.test(id);

// GET /api/tasks
// GET /api/tasks?status=completed
// GET /api/tasks?priority=high
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority } = req.query;
  const filter = {};

  if (status !== undefined) {
    if (!STATUS_VALUES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Trạng thái không hợp lệ. Chỉ chấp nhận: ${STATUS_VALUES.join(', ')}`
      });
    }
    filter.status = status;
  }

  if (priority !== undefined) {
    if (!PRIORITY_VALUES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: `Mức độ ưu tiên không hợp lệ. Chỉ chấp nhận: ${PRIORITY_VALUES.join(', ')}`
      });
    }
    filter.priority = priority;
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

// GET /api/tasks/:id
const getTaskById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: 'ID công việc không hợp lệ'
    });
  }

  const task = await Task.findById(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Không tìm thấy công việc'
    });
  }

  res.status(200).json({
    success: true,
    data: task
  });
});

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const { title, description, dueDate, priority, status } = req.body || {};

  const task = await Task.create({
    title,
    description,
    dueDate,
    priority,
    status
  });

  res.status(201).json({
    success: true,
    message: 'Tạo công việc thành công',
    data: task
  });
});

// PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: 'ID công việc không hợp lệ'
    });
  }

  const { title, description, dueDate, priority, status } = req.body || {};

  const updateData = {};

  if (title !== undefined) updateData.title = title;
  if (description !== undefined) updateData.description = description;
  if (dueDate !== undefined) updateData.dueDate = dueDate;
  if (priority !== undefined) updateData.priority = priority;
  if (status !== undefined) updateData.status = status;

  if (Object.keys(updateData).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Cần cung cấp ít nhất một trường để cập nhật'
    });
  }

  const task = await Task.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true
  });

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Không tìm thấy công việc'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Cập nhật công việc thành công',
    data: task
  });
});

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: 'ID công việc không hợp lệ'
    });
  }

  const task = await Task.findByIdAndDelete(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Không tìm thấy công việc'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Xóa công việc thành công',
    data: task
  });
});

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};