const Task = require("../models/taskModel");

exports.getTasks = (req,res) =>{
  Task.getAll((err, results)=>{
    if (err) return res.status(500).json({error:err.message});
    res.json(results);
  });
};

exports.createTasks = (req,res) => {
  const {title} = req.body;
  Task.create(title,(err,result)=>{
    if (err) return res.status(500).json({error:err.message});
    res.json({id:result.insertId,title, completed:false});
  });
};

exports.updateTasks = (req,res) => {
  const {id} = req.params;
  const {completed} = req.body;
  Task.update(id,completed, (err,result) => {
    if (err) return res.status(500).json({error:err.message});
    res.json({message: "Task updated"});
  });
};

exports.deleteTasks = (req,res) => {
  const {id} = req.params;
  Task.delete(id,(err,result) => {
    if (err) return res.status(500).send(err);
    res.json({message: "Task deleted"});
  });
};