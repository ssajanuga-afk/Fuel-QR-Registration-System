# 🚗 Fuel QR Registration System

A web-based Fuel QR Registration System developed to register vehicle details, generate QR codes, and manage vehicle information efficiently.

## 📌 Project Overview

The Fuel QR Registration System is designed to simplify vehicle registration and information management. Users can register vehicle details through a web interface, generate QR codes for registered vehicles, and retrieve or manage vehicle records through REST API services.

The system uses MongoDB to store vehicle information and Node.js with Express.js to handle backend operations.

## ✨ Key Features

- Vehicle Registration
- Automatic QR Code Generation
- QR Code Storage as Base64 PNG Data URL
- View Registered Vehicles
- Search Vehicles by Registration Number
- Search by First Name and Last Name
- Search by Email Address
- Search by Nearest Fuel Station
- Search by Fuel Type
- Search by Owner NIC
- Update Vehicle Information
- Delete Vehicle Records
- REST API Integration

## 🛠️ Technologies Used

### Frontend
- HTML5
- Bootstrap 5
- jQuery
- AJAX
- JSON

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- Mongoose

### QR Code Generation
- qrcode npm package

## 📂 Project Structure

```text
fuel-qr-system/
│
├── models/
│   └── Vehicle.js
│
├── public/
│   └── index.html
│
├── routes/
│   └── vehicles.js
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/ssajanuga-afk/Fuel-QR-Registration-System.git
```

### Step 2: Navigate to the Project Folder

```bash
cd Fuel-QR-Registration-System/fuel-qr-system
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure MongoDB

Configure your MongoDB connection string in the backend configuration.

Do not upload database credentials or `.env` files to GitHub.

### Step 5: Start the Application

```bash
node server.js
```

Open the application using the local URL and port configured in the server.

## 🔗 API Operations

The system provides REST API operations for vehicle management.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/vehicles` | Register a new vehicle |
| GET | `/api/vehicles` | Retrieve registered vehicles |
| GET | `/api/vehicles/...` | Retrieve vehicles using supported search criteria |
| PUT | `/api/vehicles/...` | Update vehicle information |
| DELETE | `/api/vehicles/...` | Delete vehicle information |

For the complete route details, refer to `routes/vehicles.js`.

## 🚘 Vehicle Information

The system manages the following vehicle details:

- Registration Number
- First Name
- Last Name
- Email Address
- Nearest Fuel Station
- Fuel Type
- Owner NIC
- Vehicle Model
- QR Code

## 🎯 Project Objectives

- Simplify vehicle registration.
- Generate unique QR codes for vehicle records.
- Store and manage vehicle information efficiently.
- Provide REST API-based vehicle management.
- Improve accessibility of vehicle information.

## 👨‍💻 Developer

**Sajanuga Sivakaran**

Higher Diploma in Information Technology (HDIT)  
Aspiring PHP Full Stack Developer | Software Engineering Student

- GitHub: https://github.com/ssajanuga-afk

## 📄 License

This project was developed for academic and educational purposes.
