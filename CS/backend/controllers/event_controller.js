const Event = require("../models/Event");
const Venue = require("../models/Venue");

exports.allEvents = async (req, res) => {
  try {
    const { category, venue, from, to } = req.query;
    const requestQuery = {};
    if (category !== undefined) {
      requestQuery.category = category;
    }
    if (venue !== undefined) {
      requestQuery.venue = venue;
    }
    if (from !== undefined || to !== undefined) {
      requestQuery.date = {};
      if (from !== undefined) {
        requestQuery.date.$gte = new Date(from);
      }
      if (to !== undefined) {
        requestQuery.date.$lte = new Date(to);
      }
    }
    const events = await Event.find(requestQuery).populate("venue");
    res.json(events);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("venue");
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    const venue = await Venue.findById(req.body.venue);
    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }
    await newEvent.save();

    return res.status(201).json(newEvent);
  } catch (err) {
    return res.status(400).json({
      message: err.message,
    });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const { title, description, category, date, price, venue } = req.body;

    if (title !== undefined) event.title = title;
    if (description !== undefined) event.description = description;
    if (category !== undefined) event.category = category;
    if (date !== undefined) event.date = date;
    if (price !== undefined) event.price = price;
    if (venue !== undefined) {
      const existingVenue = await Venue.findById(venue);

      if (!existingVenue) {
        return res.status(404).json({
          error: "Venue not found",
        });
      }

      event.venue = venue;
    }

    await event.save();
    res.json(event);
  } catch (err) {
    return res.status(400).json({
      message: err.message,
    });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const deletedEvent = await Event.findByIdAndDelete(eventId);
    const remainingEvents = await Event.find();
    const response = {
      message: "Event deleted",
      deletedEvent: deletedEvent,
      remainingEvents: remainingEvents,
    };
    res.json(response);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
  } catch (err) {
    return res.status(400).json({
      message: err.message,
    });
  }
};
