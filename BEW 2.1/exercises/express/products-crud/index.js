const express = require("express")
const app = express()

const product_routes = require("./routes/product_routes")

app.use("/products", product_routes)

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Products API is hosted at http://localhost:${PORT}`)
})
