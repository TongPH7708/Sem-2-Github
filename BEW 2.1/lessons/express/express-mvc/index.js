/*
1.Write the import statements and create the express app
2.Use the router imported at root path
3.Declare the port as a variable 3000 or 3001
4.Start the app -> .listen(?)
*/

const express  = require("express") //Import express
const routes = require("./routes/route") //Import route
const app = express() //Create instance of express

app.use('/', routes)
app.use('/about', routes)

const port = 3000
app.listen( port, ()=>{
    console.log(`Server is running at http://localhost:${port}`)
})

