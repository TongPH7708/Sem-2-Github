//Display: grid

import { useState } from "react"

export default function Calculator(){
    const [count, setCount] =  useState(0)
    const [inputValue, setInputValue] = useState(0)
    const addButtonClick = (e) =>{
        e.preventDefault()
        setCount((count) => count + Number(inputValue))
    }
    const minusButtonClick = (e) =>{
        e.preventDefault()
        setCount((count) => count - Number(inputValue))
    }
    const divideButtonClick = (e) =>{
        e.preventDefault()
        setCount((count) => count / Number(inputValue))
    }
    const multiplyButtonClick = (e) =>{
        e.preventDefault()
        setCount((count) => count * Number(inputValue))
    }
    const returnToZero = (e) =>{
        e.preventDefault()
        setCount((count) => count = 0)
    }

    return(
        <div>
            <h2>Addition Calculator</h2>
            <p>Current value is {count}</p>
            <input 
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}/>
            <br/>
            <button onClick={addButtonClick}>Add (+)</button>
            {/*Based on what we already had, creare a subtrat, divide, and multiply button */}
            <button onClick={minusButtonClick}>Subtract (-)</button>
            <button onClick={divideButtonClick}>Divide (/)</button>
            <button onClick={multiplyButtonClick}>Mutliply (x)</button>
            <button onClick={returnToZero}>RTZ</button>

        </div>
    )
}