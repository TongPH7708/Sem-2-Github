const express = require("express");
const mongoose = require("mongoose");
const user_route = require("./routes/user_route")
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use("/user", user_route)


mongoose
  .connect(
    process.env.MONGO_DB_URI
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch(() => console.log(e));