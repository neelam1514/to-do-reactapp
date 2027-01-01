import {useState , useEffect , useRef} from 'react';
import './App.css';

function App() {
  const[task, setTask] =useState('');
  const[todos,setTodos] =useState([]);
  const isFirstRender = useRef(true);

  useEffect(()=>{
    const storedTodos =JSON.parse(localStorage.getItem('todos'));
    if(storedTodos){
      setTodos(storedTodos)
    }
  }, []);

  useEffect(()=>{
    if(isFirstRender.current){
      isFirstRender.current =false;
      return; //skip saving to local storage on first render
    }
    localStorage.setItem('todos',JSON.stringify(todos));
  },[todos]);


  const handleAddTodo =()=>{
    if(task.trim()==='') return; //prevent empty task from being added
    const newTodo ={
      id:Date.now(),
      text: task,
      completed:false
    };
    setTodos([...todos, newTodo]);
    setTask('');
  }
  const toggleComplete =(id) =>{
    const updatedTodos = todos.map ((todo)=> todo.id===id? {...todo, completed: !todo.completed}: todo);
    setTodos(updatedTodos);
  }
  const deleteTodo =(id) =>{
    const filteredTodos = todos.filter((todo)=>todo.id !== id);
    setTodos(filteredTodos);
  }
  return (
    <div className ="wrapper">
    <div className="App">
      <h1> To-Do App</h1>
      <div className="input-container">
        <input type ="text" placeholder="Enter a task" value ={task} 
        onChange={(e)=>setTask(e.target.value)}></input>
        <button onClick={handleAddTodo}>Add Task</button>
      </div>
      <ul className="todo-list">
        {todos.map((todo)=>(
          <li key={todo.id}
          style = {{textDecoration: todo.completed? 'line-through':'none'}}>
            {todo.text}
            <div className="todo-buttons">
            <button onClick ={()=>toggleComplete (todo.id)}>{'\u2713'}</button>
            <button onClick ={()=>deleteTodo (todo.id)}>{'\u{1f5d1}'}</button>
            </div>
            </li>
        ))}
      </ul>
    </div>
    </div>
  );
}

export default App;
