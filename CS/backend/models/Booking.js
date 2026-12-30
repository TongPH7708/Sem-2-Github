const {Schema, model} = require("mongoose")
const User = require("./User")
const Event = require("./Event")

const bookingSchema = new Schema ({
    event:{
        type: String,
        required: true,
        ref: Event
    },
    user:{
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    tickets: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    }
})

const Booking = model("Booking", bookingSchema)
module.exports = Booking