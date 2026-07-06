import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pickupLocation: { type: String, required: true },
  dropLocation: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  cabType: { type: String, required: true },
  passengerCount: { type: Number, required: true },
  fare: { type: Number, default: 0 },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'], default: 'Pending' },
  driverName: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
