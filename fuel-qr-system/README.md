# ⛽ Fuel QR Registration System
**Assignment 2 — Web-Based Fuel QR Registration System**

---

## 📋 Requirements Coverage

| Requirement | Implementation |
|---|---|
| Front End | HTML5 + Bootstrap 5 |
| jQuery (5 uses) | ✅ See below |
| Ajax | ✅ All API calls via `$.ajax()` |
| JSON | ✅ Request & response bodies |
| Back End | Node.js + Express REST API |
| Database | MongoDB + Mongoose |

### 5 jQuery Uses (clearly labelled in code)
1. **#1** — Sidebar navigation (click handler, class toggling)
2. **#2** — Ajax: Dashboard stats load on page open
3. **#3** — Ajax: Register vehicle (POST with JSON)
4. **#4** — Ajax: Load all vehicles
5. **#5** — Click vehicle row → fetch details → Bootstrap modal

---

## 🛠 Setup & Run

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm

### 1. Install dependencies
```bash
cd fuel-qr-system
npm install
```

### 2. Configure environment
Edit `.env`:
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/fuelQRSystem
```
For MongoDB Atlas, replace with your connection string.

### 3. Start the server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 4. Open browser
```
http://localhost:3000
```

---

## 🌐 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/vehicles` | Register a vehicle |
| GET | `/api/vehicles` | Get all vehicles |
| GET | `/api/vehicles/regno/:regNo` | Find by Reg No |
| GET | `/api/vehicles/firstname/:firstName` | Find by First Name |
| GET | `/api/vehicles/lastname/:lastName` | Find by Last Name |
| GET | `/api/vehicles/email/:email` | Find by Email |
| GET | `/api/vehicles/station/:station` | Find by Nearest Station |
| GET | `/api/vehicles/fueltype/:fuelType` | Find by Fuel Type |
| GET | `/api/vehicles/nic/:nic` | Find by NIC |
| PUT | `/api/vehicles/regno/:regNo` | Update by Reg No |
| PUT | `/api/vehicles/firstname/:firstName` | Update by First Name |
| DELETE | `/api/vehicles/regno/:regNo` | Delete by Reg No |

---

## 📦 Project Structure

```
fuel-qr-system/
├── server.js              # Express app + MongoDB connection
├── package.json
├── .env                   # Environment config
├── models/
│   └── Vehicle.js         # Mongoose schema
├── routes/
│   └── vehicles.js        # All REST API routes
└── public/
    └── index.html         # Full frontend (HTML + Bootstrap + jQuery + Ajax)
```

---

## 📄 Vehicle JSON Format

```json
{
  "RegNo": "ABC-1234",
  "FirstName": "Kamal",
  "LastName": "Perera",
  "Email": "kamal@gmail.com",
  "NearestStation": "Colombo City Fuel",
  "FuelType": "Petrol",
  "OwnerNIC": "123456789V",
  "VehicleModel": "Toyota Vitz",
  "QRCode": "data:image/png;base64,..."
}
```

---

## 🔧 Task 2 — Adding a New Service

To add a new service (e.g., search by Vehicle Model):

1. **Add route in `routes/vehicles.js`:**
```js
// GET /api/vehicles/model/:model
router.get('/model/:model', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({
      VehicleModel: { $regex: req.params.model, $options: 'i' }
    });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
```

2. **Add a panel in `public/index.html`:**
   - Add sidebar item with `data-panel="search-model"`
   - Add panel `<div class="panel" id="panel-search-model">`
   - Add input + button + Ajax call using `searchAndShow()`

3. **No changes needed to `server.js` or `Vehicle.js`** — the route is auto-registered.

---

## 🗒 Notes
- QR codes are auto-generated as base64 PNG data URLs using the `qrcode` npm package
- All searches are case-insensitive
- RegNo is auto-uppercased on save
