function Tasks({ task, completeTask, deleteTask }) {
  return (
    <div className="task-item">

      <span className={task.completed ? 'task-name completed' : 'task-name'}>
        {task.name}
      </span>

      <div className="task-buttons">

        <button
          className="complete-btn"
          onClick={() => completeTask(task.id)}
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

      </div>
    </div>
  )
}

export default Tasks
