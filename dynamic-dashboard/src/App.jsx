import './App.css'
import Greeting from './Greeting';
import TaskList from './TaskList';

const App = ()=>{
  const userName = "Joe";
  const isPremium = true;
  const taskList = [
    { taskName: "Clean the fridge", completed: false },
    { taskName: "Finish homework", completed: true },
    { taskName: "Wash dishes", completed: false },
    { taskName: "Study React", completed: true },
    { taskName: "Walk the dog", completed: true }
  ];
  
  return ( 
    <div>
      {new Date().toLocaleDateString()}  {/* Adding date to the top */}
      {<Greeting name={userName} premStatus={isPremium}/>} {/* Dynamic greeting, passing name and premium status as props */}
      {<TaskList tasks={taskList}/>} {/* passing the taskList array to TaskList component */}
    </div>
  );
};

export default App
