const db = require("../config/db");

db.query(
  `CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    completed BOOLEAN DEFAULT false
  )`,(err,result)=>{
    if(err) throw err;
    console.log("Task table ready");
  }
);

const Task = {
  getAll: (callback) => {
    db.query("SELECT * FROM tasks",callback);
  },
  create: (title, callback) => {
    db.query("INSERT INTO tasks (title) VALUES (?)",[title],callback);
  },
  update: (Id,completed, callback) => {
    db.query("UPDATE tasks SET completed = ?  WHERE id = ?", [completed, Id],callback);
  },
  delete: (Id,callback) => {
    db.query("DELETE FROM tasks WHERE id=?", [Id],callback);
  },

};

module.exports = Task;