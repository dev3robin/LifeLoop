'use client';
import React, { useState, useEffect } from 'react';
import Inputfield from '../../../components/inputfield';
import Todo from '../../../components/todo';
import Todotype from '../../util/typeCheck';
import axios from 'axios';

const GroceryORErrandsDone = () => {
  const [todo, setTodo] = useState<string>('');
  const [todos, setTodos] = useState<Todotype[]>([]);

  useEffect(()=>{
    const fetchdata= async ()=>{
      try{
        const res =await axios.get("http://localhost:5000/api/all");
        setTodos(res.data)
      } catch(error){
        console.error(error)
      }
    }
  fetchdata()
  },[])

  const handleAdd = async () => {
    if (!todo.trim()) return;
    const res = await axios.post("http://localhost:5000/api/add", {
      task: todo,
      isdone: false
    });
    setTodos((prev) => [...prev, res.data]);
    setTodo('');
  };

const updateStatus = async (id: string, newStatus: boolean) => {
  try {
    const response = await axios.put(`http://localhost:5000/api/update/${id}`, {isdone: newStatus});
     setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isdone: newStatus } : todo
      )
    );
    return response;
  } catch (error: any) {
    console.error("Error updating todo:", error.response?.data || error.message);
  }
};

  const deleteTodo = async (id: string) => {
    try{
      const response = await axios.delete(`http://localhost:5000/api/delete/${id}`);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      console.log(response.data.message)
      return response
    }catch (error: any){
          console.error("Error deleting todo:", error.response?.data || error.message);

    }
  };

  const onEdit = async (id: string, newTask: string) => {
    try{
      const res=await axios.put(`http://localhost:5000/api/update/${id}`,{task: newTask})
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, task: newTask } : todo
        )
      );
      return res
    }catch(error:any){
      console.error("Error editing todo:",error.res?.data|| error.message)
    }
  };

  const drop = (e: React.DragEvent, newStatus: boolean) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData('text/plain');
    const task = todos.find((t) => t.id === draggedId);
    if (task && task.isdone !== newStatus) {
      updateStatus(task.id, newStatus);
    }
  };

  return (
    <div className="flex flex-col h-screen items-center justify-center gap-5 px-4">
      <h1 className='text-2xl'>Keep Track Of Your Activity</h1>
      <Inputfield todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
      <div className="flex flex-col gap-4 w-full">
        {/* To Do */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => drop(e, false)}
          className=" p-4 rounded-md"
        >
          <h2 className="text-xl font-bold mb-4 text-center">To Do</h2>
          <div className="flex flex-col gap-2 ">
            {todos
              .filter((todo) => !todo.isdone)
              .map((todoObj) => (
                <Todo
                  key={todoObj.id}
                  todoObj={todoObj}
                  deleteTodo={deleteTodo}
                  onEdit={onEdit}
                  updateStatus={updateStatus}
                />
              ))}
          </div>
        </div>
        <div className='w-[1px] h-full bg-[var(--tColor)]'></div>
        {/* Done */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => drop(e, true)}
          className="flex flex-col p-4 rounded-md"
        >
          <h2 className="text-xl font-bold mb-4 text-center">Completed</h2>
          <div className="flex flex-col gap-2">
            {todos
              .filter((todo) => todo.isdone)
              .map((todoObj) => (
                <Todo
                  key={todoObj.id}
                  todoObj={todoObj}
                  deleteTodo={deleteTodo}
                  onEdit={onEdit}
                  updateStatus={updateStatus}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroceryORErrandsDone;
