import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

function TodoList() {
  let [todos, setTodos] = useState([{ task: "SAMPLE skhbcbhksdTASK", id: uuidv4(), isDone : false }]);
 
  let [newToDo, setnewToDo] = useState("");

  //add task
  let addNewTask = () => {
    //  setTodos([...todos, newToDo]);
    //  // console.log(newToDo)\

    if(newToDo.trim() == ""){
      alert("Task is empty!")
      return;
    }

    // String.replace(" ","")
    // // "  hello jeevan  bshjdbfe  wfhoiuwruhf   "

    setTodos((prevTodo) => {
      return [...prevTodo, { task: newToDo, id: uuidv4() }];
    });

    setnewToDo("");
  };

  //update todo
  let updateToDoValue = (event) => {
    setnewToDo(event.target.value);
  };

  //delete todo
  let deleteTodo = (id) => {
    // console.log(id)

    // let copy =
    // console.log(copy)

    setTodos((prevTodo) => todos.filter((prevTodo) => prevTodo.id != id));
  };

  let upperCaseAll = (id) => {
    // console.log("upper case")

    setTodos( (todos) => 
      todos.map((todos) => {
        // console.log(todos)

        return {...todos, 
          task : todos.task.toUpperCase(),
        }
      })
    );
  };

  let markAllDone = (id) => {
    // console.log("upper case")

    setTodos( (todos) => 
      todos.map((todos) => {
        // console.log(todos)

        return {...todos, 

          isDone :true,
        }
      })
    );
  };


  let  updateOne = (id) => {

    setTodos( (todos) => 
      todos.map((todos) => {
        // console.log(todos)

        if(todos.id == id){
        return {...todos, 
          task : todos.task.toUpperCase(),
        }}else{
          return todos
        }
      })
    );
  }


  return (
    <>
      <input
        placeholder="ADD A TASK"
        value={newToDo}
        onChange={updateToDoValue}
      />
      <br />
      <br />
      <button onClick={addNewTask}>ADD TASK</button>
      <br />

      <h3>OUR TASK LIST</h3>
      <hr />

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style = {todo.isDone ? {textDecorationLine : "line-through" } : {}}>{todo.task}</span>
            <button onClick={() => deleteTodo(todo.id)}>DELETE</button>
            <button onClick={() => updateOne(todo.id)}>updateone</button>
          </li>
        ))}
      </ul>
      <button onClick={upperCaseAll}> convert all as uppercase</button>
      <button onClick={markAllDone}> mark all as done</button>
    </>
  );
}

export default TodoList;






