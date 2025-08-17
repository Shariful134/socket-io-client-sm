import { useState } from "react"
import { io } from "socket.io-client";

const socket = io("")



const App = ()=>{
  const [task, setTask] = useState<string | null>(null)
  

  const handleSubmit =()=>{

  }
  
  return (
    <div>
      <h2>Create Your Task: </h2>
      <input onChange={(e)=> setTask(e.target.value)}  type="text" placeholder="Task"/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}
export default App