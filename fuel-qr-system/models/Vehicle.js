const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  RegNo: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  FirstName: {
    type: String,
    required: true,
    trim: true
  },
  LastName: {
    type: String,
    required: true,
    trim: true
  },
  Email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  NearestStation: {
    type: String,
    required: true,
    trim: true
  },
  FuelType: {
    type: String,
    required: true,
    enum: ['Petrol', 'Diesel', 'Electric']
  },
  OwnerNIC: {
    type: String,
    required: true,
    trim: true
  },
  VehicleModel: {
    type: String,
    required: true,
    trim: true
  },
  QRCode: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
