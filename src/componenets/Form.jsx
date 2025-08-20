import React, { useContext } from 'react';
import { useState } from 'react';
import { TaskContext } from '../context/taskContext';


const Form = () => {
  const {addTask} = useContext(TaskContext);
  
  const [taskName, setTaskName] = useState("");
  const [taskDate, setTaskDate] = useState("");
  
  
  const handdleSummit =(e)=>{
    e.preventDefault();
    if (!taskName.trim() || !taskDate.trim()) return;
    
      addTask(taskName,taskDate);
       
      
     setTaskName("");
     setTaskDate("");

    
     
  };
  return (
     <div className="w-full h-30 p-6 shadow-md bg-gray-800">
   <form action="/" onSubmit={handdleSummit} className='flex gap-3'>
   
       <input type="text" placeholder='Add new todo' value={taskName} className="w-3/4 placeholder-amber-600 placeholder:text-xl h-18 rounded-md p-4 bg-gray-600 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent " 
        onChange={(e)=>{setTaskName(e.target.value);
       }}/>
        <input type="date" value={taskDate} className="w-30 placeholder-amber-600 placeholder:text-xl h-18 rounded-md p-4 bg-gray-600 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent "  onChange={(e)=>{
                 setTaskDate(e.target.value);
       }}/>
       <button className=" rounded-lg w-1/4 h-18 bg-blue-700">Add</button>
    
   </form>
   </div>

  );
};

export default Form;