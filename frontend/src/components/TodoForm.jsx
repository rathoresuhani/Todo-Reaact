import {useState} from 'react';

export default function TodoForm({onAdd, loading}){
  const [title,setTitle] = useState('');

const submit = (e) => {
  e.preventDefault();
  const trimmed = title.trim();
  if(!trimmed) return;
  onAdd(trimmed, () => setTitle(""));
};
return (
  <form onSubmit={submit} className="flex gap-2">
    <input 
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="...Add a new task"
    className="flex-1 rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"/>
    <button
    className="rounded-xl px-5 py-3 bg-green-600 text-black font-bold hover:bg-green-700 shadow-lg transition duration-200 border-2 border-black">
      Add task
    </button>
  </form>
);
}