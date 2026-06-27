const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let tasks = [
    { id: 1, text: 'Complete React Project', priority: 'High', completed: false },
];

// GET: Fetch all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST: Add a new task
app.post('/api/tasks', (req, res) => {
    const newTask = { id: Date.now(), ...req.body };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// DELETE: Remove a task
app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    tasks = tasks.filter(task => task.id !== parseInt(id));
    res.json({ message: 'Task deleted' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));