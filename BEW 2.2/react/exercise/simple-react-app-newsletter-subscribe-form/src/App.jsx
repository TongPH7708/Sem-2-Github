import { useState } from 'react'

import './App.css'

function App() {
  
  function subscribeButtonPress(){
    getfuckedm8
  }

  return (
    <div>
      <input
      placeholder='Input your name'
      required
      onChange={(e) => setNewTodo(e.target.value)}>
        
      </input>

      <input
      placeholder='Input your email'
      required
      onChange={(e) => setNewTodo(e.target.value)} 
      >

      </input>

      <button>Subscribe</button>
    </div>
  )
}

export default App
