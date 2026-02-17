
const TaskList = ({tasks}) => {
    const completed = tasks.filter(task=> task.completed).length;
    const incomplete = tasks.filter(task=> !task.completed).length;

  return (
    <div>
        <p>✅ Completed: {completed} | ❌ Incomplete: {incomplete}</p>
  <ul>
    {tasks.map(task => (
        <li key={task.taskName} className={task.completed ? "completed" : "incomplete"}>
            {task.completed ? "✅" : "❌"} {task.taskName}
        </li>
    ))}
  </ul>
  </div>
  );
}

export default TaskList;