import {useState, useMemo, useEffect} from 'react';
import Navbar from './components/Navbar.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoItem from './components/TodoItem.jsx';
import {
  getTasks,
  createTasks,
  updateTasks,
  deleteTasks,
} from './services/api';

import {AnimatePresence, motion} from 'framer-motion';

export default function App() {
  const [tasks,setTasks] = useState([]);
  const [loadingList,setLoadingList] = useState(true);
  const [adding,setAdding] = useState(false);

  useEffect(() => {
    (async () => {
      try{
        setLoadingList(true);
        const data = await getTasks();
        setTasks(data
          .slice()
          .sort((a,b) => Number(a.completed) - Number(b.completed))
        );
      }catch(e){
        console.error(e);
        alert('Unaable to Load files');
      }finally {
        setLoadingList(false);
      }
    })();
  },[]);
  const stats = useMemo(() => {
    const total = tasks.length;;
    const done = tasks.filter(t=>t.completed).length;
    const percent = total ? Math.round((done/total)*100):0;
    return {total,done,percent};
  },[tasks]);

  const handleAdd = async (title, clearInput) => {
    try{
      setAdding(true);
      const created = await createTasks(title);
      if(created){
        setTasks(prev => [...prev,created]);
      }else{
        const data = await getTasks();
        setTasks(data);
      }
      clearInput()?.();
    }catch(e){
      console.error(e);
      alert("failed to load task");
    }finally{
      setAdding(false);
    }
  };

  const handleToggle = async (task) => {
    const next = !task.completed;
    setTasks(prev => 
      prev.map(t => (t.id === task.id? {...t,completed:next}:t))
    );
    try{
      await updateTasks(task.id,next);
    }catch(e){
      setTasks(prev =>
        prev.map(t => (t.id === task.id ? { ...t, completed: !next } : t))
      );
      console.error(e);
      alert("Failed to update tasks");
    }
  };
  const handleDelete = async (task) => {
    const prev = tasks;
    setTasks(prev => prev.filter(t => t.id !== task.id));
    try{
      await deleteTasks(task.id);
    }catch(e){
      console.error(e);
      alert("Failed to delete tasks");
      setTasks(prev);
    }
  };
  return (
    <div className="w-screen h-screen bg-gradient-to-b from-slate-50 to-white">
    <Navbar />

    <main className="w-full h-full px-4 py-8">
      {/* hero header */}
      <section className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Your <span className="text-blue-600">Tasks</span>, organized.
        </h1>
        <p className="text-gray-600 mt-2">
          Add tasks, mark them done, and keep your day clean & focused.
        </p>
      </section>

        {/* card */}
        <section className="bg-white rounded-2xl shadow-soft border p-4 sm:p-6 h-full">
          {/* stats & progress */}
          <div className="mb-4 sm:mb-6">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>
                Completed: <b>{stats.done}</b> / {stats.total}
              </span>
              <span>{stats.percent}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
              <motion.div
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${stats.percent}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
          </div>

          {/* add form */}
          <TodoForm onAdd={handleAdd} loading={adding} />
          {/* list */}
          <div className="mt-6">
            {loadingList ? (
              <div className="text-gray-500">Loading tasks…</div>
            ) : tasks.length === 0 ? (
              <div className="text-gray-500">No tasks yet. Add your first one!</div>
            ) : (
              <ul className="space-y-2">
                <AnimatePresence initial={false}>
                  {tasks.map(task => (
                    <TodoItem
                      key={task.id}
                      task={task}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

