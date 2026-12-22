const {Schema, model} = require("mongoose")

const courseSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    instructor:{
        type: String,
        required: true
    },
    startDate: Date,
    endDate:String,
    subject: String,
    description: String,
    enrollmentCount:{
        type: Number,
        default: 0
    }
})

const Course = model("Course", courseSchema)
module.exports = Course