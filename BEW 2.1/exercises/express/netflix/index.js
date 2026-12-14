const express = require("express");
const mongoose = require("mongoose");

const showRoutes = require("./routes/shows_routes");

const app = express();
const PORT = 3000;

app.use("/shows", showRoutes);

mongoose
  .connect(
    "mongodb+srv://phuohong26t_db_user:RH70qoj76KT8UUTF@b19-phuohong.y0keske.mongodb.net/netflix",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch(() => console.log(e));
