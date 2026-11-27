import { useState } from 'react'
import ShoppingList from './shoppingList';
import './App.css'

function App() {

  const onsale = () =>{
    const onSaleItems = items.filter(onsale => onsale = true)
  }

  const showOnSaleItems = items.map(items)

  return (
    <div>
      <div>
        <h2>Shopping Cart</h2>
        <button className='btn-primary' onClick={onsale}>Show Sale Items Only</button>
        <div>
          <ul>
            <ShoppingList item={ShoppingList}/>

          </ul>
          
        </div>
      </div>
    </div>
  )
}

export default App
