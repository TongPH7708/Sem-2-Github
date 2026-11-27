import { useState, useEffect } from "react"

const App = () => {
   const [count, setCount] = useState(0);
   const [secondCount, setSecondCount] = useState(0)

   //useEffect dependency array behaviours
   //No dependency array - Effect will run on every re-render, that means no matte what useState variable is being updated, it will run
   //Empty dependency array - Effect will run only on the first load of the app
   //Dependency Array with useState variable - Effect will run when UseState variable value changes, or respective setter function of the
   //useState variable is called. 
   useEffect(() => {
    setCount(count + 1)
    document.title = `You clicked ${count} and ${secondCount} times`
   }, [count, secondCount])

   return(
     <div className="d-flex justify-content-center">
       <p>You clicked {count} times</p>
       <button className="btn btn-primary ml-3" onClick={() => setCount(count + 1)}>
         Click me
       </button>

       <p>You clicked {secondCount} times</p>
       <button className="btn btn-primary ml-3" onClick={() => setSecondCount(secondCount + 1)}>
         Click me
       </button>
     </div>
    )
  }

export default App