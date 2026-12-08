const express = require('express');
const mongoose = require('mongoose');
const { Todo, validate } = require('../models/todo');

const router = express.Router();

const NOT_FOUND = 'The todo with the given ID was not found.';

// Forwards rejected promises to the Express error handler.
const wrap = (handler) => (req, res, next) => handler(req, res, next).catch(next);

// Malformed IDs are answered with 404 instead of reaching the database.
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(404).send(NOT_FOUND);
  next();
});

const validateBody = (req, res, next) => {
  const { error, value } = validate(req.body || {});
  if (error) return res.status(400).send(error.details[0].message);
  req.todo = value;
  next();
};

router.get('/', wrap(async (req, res) => {
  res.send(await Todo.find().sort('created_at'));
}));

router.get('/:id', wrap(async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).send(NOT_FOUND);
  res.send(todo);
}));

router.post('/', validateBody, wrap(async (req, res) => {
  res.send(await Todo.create(req.todo));
}));

router.put('/:id', validateBody, wrap(async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(req.params.id, req.todo, {
    new: true,
    runValidators: true,
  });
  if (!todo) return res.status(404).send(NOT_FOUND);
  res.send(todo);
}));

router.delete('/:id', wrap(async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).send(NOT_FOUND);
  res.send(todo);
}));

module.exports = router;
