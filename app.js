const express = require('express');
const mongoose = require('mongoose');
const config = require('./config');
const todos = require('./routes/todos');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

app.use('/api/todos', todos);

// Errors are logged on the server; clients only get a generic message.
app.use((err, req, res, next) => {
  if (err.status && err.status < 500) {
    return res.status(err.status).send('Invalid request.');
  }
  console.error(err);
  res.status(500).send('Something went wrong.');
});

if (require.main === module) {
  mongoose
    .connect(config.mongoUri)
    .then(() => {
      console.log('Connected to MongoDB...');
      app.listen(config.port, () => console.log(`Listening on port ${config.port}...`));
    })
    .catch((err) => {
      console.error('Could not connect to MongoDB...', err.message);
      process.exit(1);
    });
}

module.exports = app;
