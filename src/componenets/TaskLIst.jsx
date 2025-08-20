import React, { useContext, useState } from 'react';
import { TaskContext } from '../context/taskContext';
import { LuDelete } from "react-icons/lu";
import { FaEdit } from "react-icons/fa";




const TaskList = () => {
   const {tasks,deleteTask, toggleTaskCompletion,editTask} = useContext(TaskContext);
   const [editName,seteditName] = useState("");
   const [editDate,seteditDate] = useState("");
   const [editId,seteditId] = useState(null);


    const handleEdit =(task)=>
    {
      seteditDate(task.date);
      seteditName(task.name);
      seteditId(task.id);
    }
   const  saveEdit =(id)=>
   {
    editTask(id, {name:editName, date:editDate});
      seteditDate("");
      seteditName("");
      seteditId(null);
   };
  return (
    <div>
    
     <ul className="mb-5">

        {tasks.map((task) =>(

          <li key={task.id} className="">

           {  task.id === editId? (
            <div className='flex gap-2 justify-between'>
           
         <input type="text" value={editName} onChange={(e)=>
          {seteditName(e.target.value)}
         } className='border p-1 rounded text-white text-2xl'/>
          <input type="date" value={editDate} onChange={(e)=>
          {seteditDate(e.target.value)}
         } className='border p-1 rounded text-white text-2xl'/>
         <button className='text-red-700 bg-gray-300 border rounded-md text-3xl cursor-pointer ' onClick={()=> saveEdit(task.id)
         }>
          save
         </button>

</div>)
:
      (<div className='flex gap-2 justify-between items-center'>
            <strong className={ task.iscompleted ? 'text-white text-2xl line-through' : 'text-white text-2xl'}>{task.name}</strong>
            <span className='text-white text-2xl'>{task.date}</span>
            <button className='border-lg rounded-lg p-4 text-3xl text-pink-800 ' onClick={()=>handleEdit(task)}> <FaEdit/>  </button>
           <button className='text-red-400 rounded-lg text-3xl' onClick={()=> deleteTask(task.id)
           }><LuDelete />
</button>
<input type="checkbox" className="w-5 h-5 accent-green-500 cursor-pointer" checked={task.iscompleted} onChange={()=>toggleTaskCompletion(task.id)} />
</div>)
}
          </li>

        ))}

     </ul>
    </div>
  );
};

export default TaskList;