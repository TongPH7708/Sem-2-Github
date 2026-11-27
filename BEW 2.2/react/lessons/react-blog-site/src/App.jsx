import './App.css'
import Header from "./Header.jsx"
import Post from "./Post.jsx"
import PostList from "./Postlist.jsx"

function App() {
  const posts = [
  {
    title: "My first Blog Post",
    author: "John Doe",
    content: "This is my first blog post",
    comments: ["Great Post!", "Thanks for sharing.", "You are the best."]
  }, 
  { 
    title: "My second Blog Post",
    author: "Jane Doe",
    content: "This is my second!!! blog post",
    comments: ["Dis sucks lmao", "Thanks for sharing.", "You are the best."]
  }
];
  return (
    <div className='App'>
      <Header/>
      <PostList posts={posts}/>
    </div>

  )
}

export default App
