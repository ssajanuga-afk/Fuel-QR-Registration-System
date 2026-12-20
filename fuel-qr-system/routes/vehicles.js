const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');
const QRCode = require('qrcode');

// Helper: generate QR code string
async function generateQR(regNo) {
  try {
    const qrData = await QRCode.toDataURL(regNo);
    return qrData;
  } catch {
    return regNo + '_QR';
  }
}

// POST /api/vehicles - Register a Vehicle
router.post('/', async (req, res) => {
  try {
    const { RegNo, FirstName, LastName, Email, NearestStation, FuelType, OwnerNIC, VehicleModel } = req.body;

    if (!RegNo || !FirstName || !LastName || !Email || !NearestStation || !FuelType || !OwnerNIC || !VehicleModel) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const existing = await Vehicle.findOne({ RegNo: RegNo.toUpperCase() });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Vehicle with this RegNo already exists.' });
    }

    const qrCode = await generateQR(RegNo.toUpperCase());

    const vehicle = new Vehicle({
      RegNo: RegNo.toUpperCase(),
      FirstName,
      LastName,
      Email,
      NearestStation,
      FuelType,
      OwnerNIC,
      VehicleModel,
      QRCode: qrCode
    });

    const saved = await vehicle.save();
    res.status(201).json({ success: true, message: 'Vehicle registered successfully.', data: saved });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles - Show all Registered Vehicles
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/regno/:regNo - Find by RegNo
router.get('/regno/:regNo', async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({ RegNo: req.params.regNo.toUpperCase() });
    if (!vehicle) return res.status(404).json({ success: false, message: 'Vehicle not found.' });
    res.json({ success: true, data: vehicle });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/firstname/:firstName - Find by Owner's First Name
router.get('/firstname/:firstName', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ FirstName: { $regex: req.params.firstName, $options: 'i' } });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/lastname/:lastName - Find by Owner's Last Name
router.get('/lastname/:lastName', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ LastName: { $regex: req.params.lastName, $options: 'i' } });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/email/:email - Find by Owner's Email
router.get('/email/:email', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ Email: { $regex: req.params.email, $options: 'i' } });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/station/:station - Find by Nearest Fuel Station
router.get('/station/:station', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ NearestStation: { $regex: req.params.station, $options: 'i' } });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/fueltype/:fuelType - Find by Fuel Type
router.get('/fueltype/:fuelType', async (req, res) => {
  try {
    const allowed = ['Petrol', 'Diesel', 'Electric'];
    const ft = req.params.fuelType;
    const match = allowed.find(f => f.toLowerCase() === ft.toLowerCase());
    if (!match) return res.status(400).json({ success: false, message: 'Invalid fuel type. Use Petrol, Diesel, or Electric.' });
    const vehicles = await Vehicle.find({ FuelType: match });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/vehicles/nic/:nic - Find by Owner's NIC
router.get('/nic/:nic', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ OwnerNIC: { $regex: req.params.nic, $options: 'i' } });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/vehicles/regno/:regNo - Update Vehicle by RegNo
router.put('/regno/:regNo', async (req, res) => {
  try {
    const { RegNo: _, QRCode: __, ...updates } = req.body; // prevent RegNo/QR override
    const vehicle = await Vehicle.findOneAndUpdate(
      { RegNo: req.params.regNo.toUpperCase() },
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!vehicle) return res.status(404).json({ success: false, message: 'Vehicle not found.' });
    res.json({ success: true, message: 'Vehicle updated successfully.', data: vehicle });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/vehicles/firstname/:firstName - Update Vehicle by First Name
router.put('/firstname/:firstName', async (req, res) => {
  try {
    const { RegNo: _, QRCode: __, ...updates } = req.body;
    const result = await Vehicle.updateMany(
      { FirstName: { $regex: `^${req.params.firstName}$`, $options: 'i' } },
      { $set: updates },
      { runValidators: true }
    );
    res.json({ success: true, message: `${result.modifiedCount} vehicle(s) updated.` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/vehicles/regno/:regNo - Delete by RegNo
router.delete('/regno/:regNo', async (req, res) => {
  try {
    const vehicle = await Vehicle.findOneAndDelete({ RegNo: req.params.regNo.toUpperCase() });
    if (!vehicle) return res.status(404).json({ success: false, message: 'Vehicle not found.' });
    res.json({ success: true, message: `Vehicle ${req.params.regNo.toUpperCase()} deleted successfully.` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
