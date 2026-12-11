import { useState } from 'react'
import TaskList from './TaskList'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  function addTask() {
    if (task.trim() === '') {
      return
    }

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  function completeTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id))
  }

  return (
    <div className="app">
      <h1>TO-DO LIST</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>

      <TaskList
        tasks={tasks}
        completeTask={completeTask}
        deleteTask={deleteTask}
      />
    </div>
  )
}

export default App
