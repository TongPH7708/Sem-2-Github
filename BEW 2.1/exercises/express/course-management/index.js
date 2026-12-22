const express = require("express");
const mongoose = require("mongoose");
const instructor_routes = require("./routes/instructor_routes")
const course_routes = require("./routes/course_routes")
const app = express();
const PORT = 3000;
require("dotenv").config()

app.use('/instructor', instructor_routes)
app.use('/course', course_routes)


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