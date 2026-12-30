const Booking = require("../models/Booking");
const Event = require("../models/Event");

exports.allBookings = async (req, res) => {
  try {
    const { category, venue, from, to } = req.query;

    const requestQuery = {};
    if (category !== undefined) requestQuery.category = category;
    if (venue !== undefined) requestQuery.venue = venue;
    if (from !== undefined || to !== undefined) {
      requestQuery.date = {};
      if (from !== undefined) requestQuery.date.$gte = from;
      if (to !== undefined) requestQuery.date.$lte = to;
    }

    if (req.user.role !== "admin") {
      requestQuery.user = req.user._id;
    }

    const bookings = await Booking.find(requestQuery)
      .populate({
        path: "event",
        populate: {
          path: "venue",
        },
      })
      .populate("user", "name email");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        error: "Booking not found",
      });
    }

    if (!booking.user.equals(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({
        error: "This is not your booking",
      });
    }

    await booking.populate({
      path: "event",
      populate: {
        path: "venue",
      },
    });

    await booking.populate("user", "name email");

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createBooking = async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);

    if (!event) {
      return res.status(404).json({
        error: "Event not found",
      });
    }

    const newBooking = new Booking({
      event: req.body.event,
      user: req.user._id,
      tickets: req.body.tickets,
    });

    await newBooking.save();

    res.status(201).json(newBooking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        error: "Booking not found",
      });
    }

    if (!booking.user.equals(req.user._id)) {
      return res.status(403).json({
        error: "This is not your booking",
      });
    }

    booking.tickets = req.body.tickets;

    await booking.save();

    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        error: "Booking not found",
      });
    }

    if (!booking.user.equals(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({
        error: "This is not your booking",
      });
    }

    await booking.deleteOne();

    res.status(200).json({
      message: "Booking deleted successfully",
      booking: booking,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
