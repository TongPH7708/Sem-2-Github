import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink} from 'react-router'
import './App.css'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import Categories from './pages/Categories'


function App() {

  return <BrowserRouter>
    <Navigation />
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/categories' element={<Categories/>}/>
      <Route path='/edit:id' element={<EditNote notes={notes} categories ={Categories}/>}/>
    </Routes>
  </BrowserRouter>
  
}

export default App
