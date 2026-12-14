const express = require('express')

const router = express.Router()

//Router level middleware
router.use((req, res, next) => {
    console.log("Router-level middleware being executed")
    next()
}) //This middleware will only execute if u r accessing a route in this router.

//Route level middleware
const routeLevelMiddleware = (res, req, next) => {
    console.log("Only /api/user route will see this console.log message")
    next()
}

router.get("/user", routeLevelMiddleware, (req, res) => {
    res.send("User Page Route")
})

router.get("/user/:userId", (req,res) => {
    res.send(`User ID: ${req.params.userId}`)
})

module.exports = router