import { useState } from 'react'
import Form from './componenets/form'
import TaskFilter from './componenets/TaskFilter'
import TaskList from './componenets/TaskLIst'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="p-16">

    <div className="w-full flex h-25 p-5 border overflow-hidden rounded-xl items-center justify-center shadow-xl">
      <h1 className="text-2xl text-gray-900 font-extrabold">
        TODO App
      </h1>
    </div>

    <div className="p-20">

      <div className="">
         <Form/>
      </div>
          
      <div >
        <h2 className=" mt-10 text-xl text-gray-950">
          Filter Task
        </h2>
        <div className=" px-10 py-3 rounded-lg bg-gray-800">
      <TaskFilter/>
        </div>
     
      </div>

      <div className="px-20 mt-10 py-7 h-60 bg-gray-800">
        <TaskList/>
      </div>
   
    </div>
   </div>
  )
}

export default App
