// Import the express module
const express  = require("express") //<- Old way of using import lol
const apiRoutes = require("./routes/api")

//Create an instance of express
const app = express()

// //This will allow your express app to accept incoming body as json
// app.use(express.json())

//app.use(express.urlencoded({extended: true}))


//**WILL COME OUT IN EXAM**
//Useful if your express app only serve files
// app.use(express.static("public"))

//Define a middleware function
app.use((req, res, next)  => {
    console.log(`Request method ${req.method}, Request URL: ${req.url}`)
    next(); //pushes function to next in line
})

app.use((req, res, next) => {
    console.log("Middleware 2")
    next()
})

app.use((req, res, next) => {
    console.log("Middleware 1")
    next()
})

//Application level middleware
app.use((req, res, next) =>{
    console.log("Time: ", Date.now())
    next()
})//This middleware is application level, because it is written in the root app file

//Router level middleware
//Will be written in routers  -> check api.js

//Request -> What comes in
//Response -> What goes out

//Error handling middleware
// app.use((err, req, res, next) => {
//     console.error(err.stack)
//     res.status(500).send("Something broke lmao >:)")
// })

// app.get("/error", (req, res, next) => {
//     const err = new Error("Sum Ting Wong")
//     next(err)
// })

//Define a route
app.get('/', (req, res) => {
    res.send("Home Page Route")
})

app.post('/', (req, res) => {
    res.send(`Message received: ${req.body.msg}`)
})

//Route paramaters
app.get('/users/:userId', (req, res) => {
    res.send(`User ID: ${req.params.userId}`)  
})

app.use('/api', apiRoutes)

//Start the server
const port = 3000 //Define the port as a constant variable
app.listen( port, ()=>{
    console.log(`Server is running at http://localhost:${port}`)
})//Dis da action of starting ur server
