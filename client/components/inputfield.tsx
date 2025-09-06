import React from 'react'
interface props{
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd:()=>void
}
const Inputfield = ({
  todo,setTodo,handleAdd
}:props) => {
  return (
    <div className='flex gap-2'>
      <input type="text" placeholder='Make notes '
         className='border-1 p-4 rounded-xl ' 
        value={todo} name='notes'
        onChange={(e) => setTodo(e.target.value)}/>
      <button className='p-2 border-1 rounded-lg'onClick={handleAdd}>Add</button>    
    </div>
  )
}

export default Inputfield