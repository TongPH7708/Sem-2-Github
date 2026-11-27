import { useState } from "react"

const HomePage = () =>{
    return(
        <div>
            <h1>All Notes</h1>
            
            <div>
                <label>Category </label>
                <select
                onChange={(e) => setInputValue(e.target.value)}>
                    <option value="All Categories">All Categories</option>
                    <option value="Personal">Personal</option>
                    <option value="Work">Work</option>
                    <option value="Ideas">Ideas</option>
                </select>
                
                <label>Sort by</label>
                <select
                onChange={(e) => setInputValue(e.target.value)}>
                    <option value="All Categories">Last Updated</option>
                    <option value="Personal">Title</option>
                </select>

            </div>
        </div>
    )
}

export default HomePage