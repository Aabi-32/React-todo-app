import React, { useContext } from 'react';
import { TaskContext } from '../context/taskContext';

const TaskFilter = () => {
  const {tasks,all,completed} = useContext(TaskContext);
  return (
     <div className='flex  gap-4'>
        <button className="bg-pink-500 px-5 py-2" on t>
            all ({all})
        </button >
      
          <button className="bg-pink-500 px-5 py-2">
            Compleated ({completed})
        </button>
    </div>
  
  );
};

export default TaskFilter;