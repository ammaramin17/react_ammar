import  { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  const [todos,setTodos]=useState([]);
  
  const handleAddTodo = () => {
    const inputText=document.getElementById('heading').value;
    if (inputText.trim() !== ''){
      setTodos([...todos,{heading:inputText,lists:[]}]);
      document.getElementById('heading').value='';
    }
  }
  const handleAddList=(index) =>{
    const inputItemText=document.getElementsByClassName("list-input")[index].value;
    if (inputItemText.trim()!==''){
      const newTodos=[...todos];
      newTodos[index].lists.push(inputItemText);
      setTodos(newTodos);
      document.getElementsByClassName("list-input")[index].value='';
    }
  }
  const handleDeleteTodo=(index)=>{
    const newTodos=[...todos];
    newTodos.splice(index,1);
    setTodos(newTodos);
  }
  const handleDeleteList=(index,listIndex)=>{
    const newTodos=[...todos];
    newTodos[index].lists.splice(listIndex,1);
    setTodos(newTodos);
  }
 

  return (
    <>
      <div className="todo-container">
        <h1 className="title">My Todo List</h1>
        <div className="input-container">
          <input id="heading" type="text" className="heading-input" placeholder="Enter heading" />
          <button className="add-list-button" onClick={handleAddTodo}>Add Heading</button>
        </div>
      </div>
      <div className="todo_main">
        {todos.map((todo,index) => (
          <div key={index} className='todo-card'>
            <div className='heading_todo'>
              <h3>{todo.heading}</h3>
              <button className='delete-button-heading' onClick={()=>handleDeleteTodo(index)}>Delete Heading</button>
            </div>
            <div className='add_list'>
              <input type="text" id="item" className="list-input" placeholder="Add list"/>
              <button className="add-list-button" onClick={()=>handleAddList(index)}>Add Item</button>
            </div>
            <ul>
              {todo.lists.map((list,listIndex)=> (
                <li key={listIndex} className='todo_inside_list'>
                  <p>{list}</p>
                  <button className='delete-button-heading' onClick={()=>handleDeleteList(index,listIndex)}>Delete Item</button>
                </li>
              ))}
            </ul>
          </div>
      ))}
      </div>
    </>
  );
};

export default TodoList;