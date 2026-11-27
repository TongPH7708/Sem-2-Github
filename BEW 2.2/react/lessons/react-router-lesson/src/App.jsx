import { BrowserRouter, Routes, Route, Link, NavLink} from 'react-router'
import Navigation from './Components/Navigation'
import Home from './Pages/Home'
import About from './Pages/About'
import Blog from './Pages/Blog'
import BlogPost from './Pages/BlogPost'
import Comments from './Components/Comments'



/* 
BrowserRouter: It uses the HTML5 history API to keep your UI in sync with the URL.
Routes: Something that lets you define multiple routes
Route: Something that lets you define a single route
*/

const App = () =>{
  return <BrowserRouter>
    <Navigation />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/blog/:id' element={<BlogPost/>}>
        <Route path='comments' element={<Comments/>}/>
      </Route>

    </Routes>
  </BrowserRouter>
}


  export default App
