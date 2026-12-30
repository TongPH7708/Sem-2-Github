const express = require("express")

const booking_controller = require ("../controllers/booking_controller")
const admin = require("../middlewares/admin")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, booking_controller.allBookings)
router.get("/:id", auth, booking_controller.getBookingById)

router.post("/", auth, admin, booking_controller.createBooking)

router.put("/:id", auth, admin, booking_controller.updateBooking)

router.delete("/:id", auth, admin, booking_controller.deleteBooking)

module.exports = router