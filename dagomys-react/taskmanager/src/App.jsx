import { useState, useEffect } from 'react'
import './index.css'
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stats from './pages/Stats';
import { TaskProvider } from './context/TaskContext';
function App() {
  // const [tasks, setTasks] = useState(() => {
  //   const savedTasks = localStorage.getItem('tasks');
  //   return savedTasks ? JSON.parse(savedTasks) : [];
  // });

  // // Update localStorage whenever tasks change
  // useEffect(() => {
  //   localStorage.setItem('tasks', JSON.stringify(tasks));
  // }, [tasks]);

  // function addTask(title, priority) {
  //   const newTasks = {
  //     id: Date.now(),
  //     title: title,
  //     priority: priority,
  //     completed: false,
      
  //   }
  //   setTasks([...tasks, newTasks]);
  // }
  // function removeTask(id) {
  //   setTasks(tasks.filter((task) => task.id !== id));
  // }
  // function toggleTask(id) {
  //   setTasks(tasks.map((task) => {
  //     return task.id === id ? { ...task, completed: !task.completed } : task;
  //   }));
  // }

  // function updateTask(id, newTitle) {
  //   setTasks(tasks.map((task) => {
  //     return task.id === id ? { ...task, title: newTitle } : task;
  //   }));
  // }
  return (
    <TaskProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <Home
            // tasks={tasks}
            // addTask={addTask}
            // removeTask={removeTask}
            // toggleTask={toggleTask}
            // updateTask={updateTask}
        />} />
        <Route path="/stats" element={<Stats 
        // tasks={tasks} 
        />} />
      </Routes>
    </TaskProvider>
  )
}

export default App;
