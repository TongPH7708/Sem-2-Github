const express = require("express");
const mongoose = require("mongoose");
const venue_route = require("./routes/venue_routes");
const event_route = require("./routes/event_routes");
const user_route = require("./routes/user_route");
const booking_route = require("./routes/booking_routes")
const cors = require("cors")
const app = express();
const PORT = 3000;
require("dotenv").config();

app.use(cors())
app.use("/venues", venue_route);
app.use("/events", event_route);
app.use("/booking", booking_route)
app.use("/user", user_route)

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch(() => console.log(e));
