const Booking =require("../models/Booking");

const getBookings = async(req, res) => {
  try{
    const bookings = await Booking.find({email: req.user.email });
    res.status(200).json(bookings);
  }catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({...req.body,email:req.user.email});
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getBookings,
  createBooking,
};