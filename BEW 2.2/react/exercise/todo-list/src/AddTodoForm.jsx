import { useState } from "react";
                                     //Step 4 -> Jump to App
export default function AddTodoForm({addNewTodo}) {
    const [newTodo, setNewTodo] = useState ("")

    //Step 2
    const handleAddButtonClick = (e) =>{
        e.preventDefault()
        const newTodoObject = {
            
            label: newTodo,
            isCompleted: false
        }
        //Step 3
        addNewTodo(newTodoObject)
        setNewTodo("")

    }

    return (
        <div className="mt-4">
            <form className="d-flex justify-content-between align-items-center">
                <input 
                type="text"
                className="form-control"
                placeholder="Add new item..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                required
                />
                <button className="btn btn-primary btn-sm rounded ms-2" onClick={handleAddButtonClick}>Add</button> 
                {/* Step 1 */}
            </form>
        </div>
    );
}