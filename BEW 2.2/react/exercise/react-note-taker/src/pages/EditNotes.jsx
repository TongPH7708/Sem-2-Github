import { useState } from "react"

const [title,setTitle] = useState('');



const AddNotes = () =>{
    return(
        <div>
        <h1>Edit Note</h1>
        <input 
        placeholder="Title"
        value={title}
        onChange={e =>setTitle(e.target.value)}
        ></input>
        </div>

    )
}

export default AddNotes