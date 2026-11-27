import { useState } from 'react'

export default function ShoppingList() {
  const [item, setItem] = useState([
  { id: 1, name: "T-shirt", price: 20, onSale: true },
  { id: 2, name: "Jeans", price: 50, onSale: false },
  { id: 3, name: "Socks", price: 5, onSale: true },
  { id: 4, name: "Hat", price: 15, onSale: false },
  { id: 5, name: "Shoes", price: 65, onSale: true }
  ]
  )}

  return(
    <ul>
        <li></li>
    </ul>
  )
