const express = require("express");
const mongoose = require("mongoose");
const venue_route = require("./routes/venue_routes");
const event_route = require("./routes/event_routes");
const app = express();
const PORT = 3000;
require("dotenv").config();

app.use("/venues", venue_route);
app.use("/events", event_route);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch(() => console.log(e));
