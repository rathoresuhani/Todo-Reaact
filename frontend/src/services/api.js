import axios from 'axios';
 const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
 });

 export const getTasks = async() => {
  const res = await api.get('/tasks');

  return res.data.map(t => ({...t, completed: !!t.completed}));
 };

 export const createTasks = async(title) => {
  const res = await api.post('/tasks',{title, completed:false});
  if(res.data && res.data.id !== undefined){
    return {...res.data, completed: !!res.data.completed};
  }
  return null;
 }

 export const updateTasks = async(id,completed) => {
  const res = await api.put(`/tasks/${id}`, {completed});
  return res.data;

 }

 export const deleteTasks = async(id) => {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
 }