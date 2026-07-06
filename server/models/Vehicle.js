import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true, unique: true, trim: true },
  cabType: { type: String, required: true },
  model: { type: String, required: true },
  seats: { type: Number, required: true },
  availability: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
