const mongoose = require('mongoose');
const express = require('express');
const taskRoutes = require('./routes/taskRoutes.js');

const router = express.Router();

const app = express();

app.use(express.json());

app.use('/', taskRoutes);

mongoose.connect('mongodb://localhost:27017/taskdb')
.then(() => console.log('Connected to mongoDB'))
.catch(err => console.log(err));

app.listen(3000, () => { console.log('Server is running on port 3000')});