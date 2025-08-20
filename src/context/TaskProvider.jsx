import React, { useEffect, useState } from 'react';
import { TaskContext } from './taskContext';

const TaskProvider = ({children}) => {
    const [tasks, settasks] = useState(()=>{
        const storedTask= localStorage.getItem('tasks');
        return storedTask ? JSON.parse(storedTask) : [];
    });

    useEffect(()=>{
      localStorage.setItem('tasks',JSON.stringify(tasks));
    },[tasks]);
      const all= tasks.length;
      const completed= tasks.filter((task)=> task.iscompleted).length;
    const addTask =(name,date)=>
    {
        const newTask={
            id: Date.now(),
            name,
            date,
            iscompleted: false
        };
        settasks((prev)=> [...prev, newTask]);
    };
    const editTask = (id, updatedTask)=>
    {
         settasks((prev) =>
          prev.map((task)=>
          task.id === id ? {...task, ...updatedTask} : task
        )
        );
    }
    const deleteTask = (id)=>
    {
        settasks((prev)=> prev.filter((task)=> task.id !==id));
    };

    const toggleTaskCompletion =(id)=>{
         settasks((prev) => 
           prev.map((task)=> task.id === id ? {...task, iscompleted: !task.iscompleted}: task)
        );
    };
  return (
     <TaskContext.Provider value={{tasks,addTask, deleteTask, toggleTaskCompletion,all, completed,editTask}}>
        {children}
     </TaskContext.Provider>
  );
};

export default TaskProvider