import Tasks from './Tasks'

function TaskList({ tasks, completeTask, deleteTask }) {
  return (
    <div className="task-list">
      <h2>TASK LIST</h2>

      {tasks.map((task) => (
        <Tasks
          key={task.id}
          task={task}
          completeTask={completeTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  )
}

export default TaskList
