'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

axios.defaults.withCredentials = true;

export default function Tasks() {
  const router = useRouter();

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    user_id: '',
    title: '',
    description: '',
  });
  const [error, setError] = useState('');

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:8000/api/auth/logout');
      router.push('/login');
    } catch {
      alert('Logout failed');
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        'http://localhost:8000/api/task/getTasks'
      );
      setTasks(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        router.push('/login');
      } else {
        setError('Failed to load tasks');
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post(
        'http://localhost:8000/api/task/createTask',
        form
      );
      setForm({ user_id: '', title: '', description: '' });
      fetchTasks();
    } catch {
      setError('Failed to create task');
    }
  };

  const markCompleted = async (id) => {
    try {
      await axios.put(
        `http://localhost:8000/api/task/updateTask/${id}`,
        { status: 'completed' }
      );
      fetchTasks();
    } catch {
      setError('Failed to update task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8000/api/task/deleteTask/${id}`
      );
      fetchTasks();
    } catch {
      setError('Failed to delete task');
    }
  };

  return (
   <div className="min-h-screen bg-gray-100 p-6">
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Tasks</h2>
        <button
          onClick={handleLogout}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Logout
        </button>
      </div>

      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="md:col-span-2 space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-4 rounded-xl shadow-sm border"
            >
              <h4 className="text-lg font-medium">{task.title}</h4>
              <p className="text-sm text-gray-500 mb-1">
                ID: {task.id}
              </p>
              <p className="text-gray-700 mb-2">
                {task.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-sm">
                  Status:{' '}
                  <span
                    className={
                      task.status === 'completed'
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }
                  >
                    {task.status}
                  </span>
                </span>

                <div className="flex gap-2">
                  {task.status !== 'completed' && (
                    <button
                      onClick={() => markCompleted(task.id)}
                      className="text-sm px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Complete
                    </button>
                  )}

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-sm px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md h-fit">
          <h3 className="text-xl font-semibold mb-4">
            Create Task
          </h3>

          <form onSubmit={createTask} className="space-y-4">
            <input
              placeholder="User ID"
              value={form.user_id}
              onChange={(e) =>
                setForm({ ...form, user_id: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Create Task
            </button>
          </form>
        </div>
      </div>
    </div>
  ); 
}
