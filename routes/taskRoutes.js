const express = require('express');
const Task = require('../models/schema.js');

const router = express.Router();

//CREATE
router.post('/tasks', async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

//READ (by all)
router.get('/tasks', async (req,res) => {
    try{
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch(err){
        res.status(500).json({ error : err.message});
    }
});

//READ (by id)
router.get('/tasks/:id', async (req,res) =>{
    try{
        const task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json('task not found');
        res.status(200).json(task);
    } catch(err) {
        res.status(400).json({ error: err.message});
    }
});

//UPDATE
router.put('/tasks/:id', async (req,res) => {
    try{
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new : true});
        if(!task) return res.status(404).json('task not found');
        res.status(200).json(task);
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

//DELETE
router.delete('tasks/:id', async (req,res) => {
    try{
        const task = await Task.findByIdAndDelete(req.params.id);
        if(!task) return res.status(404).json('task not found');
        res.status(204).json('task deleted');
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

module.exports = router;


