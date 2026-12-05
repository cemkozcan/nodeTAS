const express = require('express');
const app = express();
const team = require('./routes/team');
const tasks = require('./routes/tasks');
const assignments = require('./routes/assignments');
const logger = require('./middleware/logger');

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use('/api/team', team);
app.use('/api/tasks', tasks);
app.use('/api/assignments', assignments);

app.get('/', (req, res) => {
  res.send('Welcome to the Team and Task Management API');
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

module.exports = app;