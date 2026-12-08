const mongoose = require('mongoose');
const Joi = require('joi');

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    task: { type: String, required: true, trim: true, maxlength: 2000 },
    completed: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const Todo = mongoose.model('Todo', todoSchema);

const validationSchema = Joi.object({
  title: Joi.string().trim().max(200).required(),
  task: Joi.string().trim().max(2000).required(),
  completed: Joi.boolean(),
});

exports.Todo = Todo;
exports.validate = (todo) => validationSchema.validate(todo);
