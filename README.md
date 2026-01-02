# Queue-Free Digital Prescription & Pharmacy Management System

A comprehensive full-stack web application designed for hospital management, enabling digital prescriptions, pharmacy operations, and billing in a queue-free environment.

## 🚀 Features

### 👨‍⚕️ Doctor Module

- Patient registration with auto-generated Patient ID (e.g., P0001)
- Integrated prescription creation with medicine details (name, dosage, quantity, days)
- Submit prescription directly to pharmacy

### 🏥 Pharmacy Module

- View all prescriptions with search by Patient ID
- Prepare prescriptions (auto-generates bill with calculated totals)
- Mark prescriptions as delivered (final status, no further changes)
- Track prescription lifecycle: Sent to Pharmacy → Prepared → Delivered

### 💰 Billing Module

- Patients fetch bills using Patient ID
- Display detailed invoice with medicine breakdown and total
- Update payment status (Unpaid/Paid)

### 👑 Admin Module

- Overview dashboard with tabs for Doctors, Patients, Prescriptions, Bills
- View and manage all system data

### 🔐 Authentication

- Role-based login: Doctor, Pharmacy, Admin
- Simple username/password (no real auth for demo)

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js + MongoDB (Mongoose)
- **Database**: MongoDB with schemas for Patient, Doctor, Medicine, Prescription, Bill

## 📋 Prerequisites

- Node.js (v20.19+ or v22.12+)
- MongoDB (running locally on port 27017)
- npm or yarn

## 🏗️ Installation & Setup

### 1. Clone/Download the Project

```
cd "C:\Users\shabi\OneDrive\Desktop\Medical billing system"
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run seed  # Optional: Adds sample data (medicines, doctors)
npm run dev
```

- Server runs on: http://localhost:5000
- Seeds sample medicines: Paracetamol, Ibuprofen, Amoxicillin, Aspirin

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

- App runs on: http://localhost:5173

### 4. Access the Application

- Open http://localhost:5173 in your browser
- Login with any role (no password required for demo)

## 📖 Usage Guide

### Doctor Workflow

1. Login as Doctor
2. Fill patient details (name, age, gender, contact)
3. Add medicines (name, dosage, quantity, days)
4. Click "Register Patient & Submit Prescription"
5. Patient ID is auto-generated and displayed

### Pharmacy Workflow

1. Login as Pharmacy
2. View all prescriptions in table
3. Use search bar to filter by Patient ID
4. Click "Prepare" for pending prescriptions (creates bill)
5. Click "Mark Delivered" for prepared prescriptions (locks status)

### Billing Workflow

1. Go to Billing page
2. Enter Patient ID
3. View invoice with medicine details and total
4. Update payment status if needed

### Admin Workflow

1. Login as Admin
2. Switch between tabs: Doctors, Patients, Prescriptions, Bills
3. View all data in table format

## 🗄️ Database Schemas

### Patient

```javascript
{
  patientId: String (auto-generated, e.g., "P0001"),
  name: String,
  age: Number,
  gender: String,
  contact: String
}
```

### Prescription

```javascript
{
  patientId: String,
  doctor: String,
  medicines: [{
    name: String,
    dosage: String,
    quantity: Number,
    days: Number
  }],
  status: String ("Sent to Pharmacy" | "Prepared" | "Delivered")
}
```

### Bill

```javascript
{
  prescriptionId: ObjectId,
  patientId: String,
  medicines: [{
    name: String,
    quantity: Number,
    price: Number,
    total: Number
  }],
  total: Number,
  status: String ("Unpaid" | "Paid")
}
```

## 🔌 API Endpoints

### Patients

- `POST /api/patients` - Register new patient
- `GET /api/patients/:id` - Get patient by ID
- `GET /api/patients` - Get all patients (admin)

### Prescriptions

- `POST /api/prescriptions` - Create prescription
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/pending` - Get pending prescriptions
- `PUT /api/prescriptions/:id/prepare` - Mark as prepared & create bill
- `PUT /api/prescriptions/:id/deliver` - Mark as delivered

### Bills

- `GET /api/bills/:patientId` - Get bill by patient ID
- `PUT /api/bills/:id` - Update bill status
- `GET /api/bills` - Get all bills (admin)

### Doctors

- `GET /api/doctors` - Get all doctors
- `POST /api/doctors` - Add new doctor

## 🎨 UI Design

- **Theme**: Light gray background (`bg-gray-100`)
- **Cards**: White background, rounded-xl, shadow-md, padding p-6
- **Buttons**: Blue primary (`bg-blue-600`), Green success (`bg-green-600`)
- **Inputs**: Bordered, rounded-lg, focus ring
- **Tables**: Clean, bordered rows for lists
- **Layout**: Centered, max-width 900px, gap-6 spacing

## 🐛 Troubleshooting

### Node.js Version Error

- Upgrade to Node.js 20.19+ or 22.12+
- Download from https://nodejs.org/

### MongoDB Connection

- Ensure MongoDB is running: `mongod` or start MongoDB service
- Default port: 27017

### Permission Errors

- Run PowerShell as Administrator
- Or move project out of OneDrive to local folder

### Search Not Working

- Check browser console for debug logs
- Ensure prescriptions have patientId

## 📝 Development Notes

- Clean folder structure with separate frontend/backend
- Error handling in API responses
- Auto-generated IDs for patients
- Status-based workflow locking
- Responsive design with Tailwind CSS

## 🤝 Contributing

This is a demo project. For production use:

- Add real authentication (JWT, bcrypt)
- Input validation and sanitization
- Error logging and monitoring
- Unit tests
- Environment variables for config

---

**Demo Credentials**: No passwords required. Login with any role selection.
