const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề là bắt buộc'],
      trim: true,
      maxlength: [200, 'Tiêu đề không được vượt quá 200 ký tự']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Mô tả không được vượt quá 1000 ký tự'],
      default: ''
    },
    dueDate: {
      type: Date,
      required: [true, 'Thời hạn là bắt buộc'],
      validate: {
        validator: function (value) {
          return value instanceof Date && !isNaN(value);
        },
        message: 'Thời hạn phải là ngày hợp lệ'
      }
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Mức độ ưu tiên chỉ nhận: low, medium, high'
      },
      default: 'medium'
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'in_progress', 'completed'],
        message: 'Trạng thái chỉ nhận: pending, in_progress, completed'
      },
      default: 'pending'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

taskSchema.index({ status: 1, priority: 1 });

module.exports = mongoose.model('Task', taskSchema);