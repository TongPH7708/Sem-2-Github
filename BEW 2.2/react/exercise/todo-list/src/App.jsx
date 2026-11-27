import { useEffect, useState } from "react";
import AddTodoForm from "./AddTodoForm";
import TodoList from "./TodoList";
function App() {

    const  [todos, setTodos]  = useState([
      // {
      //   id: 1,
      //   label: "Task 1",
      //   isCompleted: true
      // },
      // {
      //   id: 2,
      //   label: "Task 2",
      //   isCompleted: false
      // },
      // {
      //   id: 3,
      //   label: "Task 3",
      //   isCompleted: false
      // }


      ])

      const [initialLoad, setInitialLoad] = useState(true)

      const toggleIsComplete = (clickedId) => {
    setTodos(todos.map((todo) => {
        return todo.id === clickedId
            ? { ...todo, isCompleted: !todo.isCompleted }
            : todo;
    }));
};

  //Step 7
  const addNewTodo = (newTodo) =>{
    let newId
    if(todos.length == 0){
      newId = 101
    } else{
      newId = todos[todos.length-1].id + 1
    }
    const newTodoWithId = {id: newId, ...newTodo}
    //let challenge = (todos.length == 0) ? newId = 101 : newId = todos[todos.length-1].id + 1;
    setTodos([...todos, newTodoWithId])
  }
  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  useEffect(() =>{
    if(initialLoad){
      setInitialLoad(false)
      return 
    }
    const savedTodos = localStorage.getItem("todos")
    const todosArray = JSON.parse(savedTodos)
    setTodos(todosArray)
    
  },[])




    return (
        <div
            className="card rounded shadow-sm"
            style={{
                maxWidth: "500px",
                margin: "60px auto",
            }}
        >
            <div className="card-body">
                <h3 className="card-title mb-3">My Todo List</h3>
                <TodoList todoList={todos}  toggleIsCompleted={toggleIsComplete}/>
                {/*Step 5                Step 6*/}
                <AddTodoForm addNewTodo={addNewTodo}/>
                {/*<button onClick={addTodo}>Add todo</button>*/}
            </div>
        </div>
    );
}

export default App;