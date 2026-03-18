# NEURAMED

### AI-Powered Household Medicine Management & Safe Redistribution Platform

---

# 1. Project Overview

**NEURAMED** is an AI-powered web platform designed to reduce **household medicine wastage** and enable **safe redistribution of unused medicines** through verified NGOs and pharmacists.

Many households buy medicines that eventually expire because people forget about them or purchase duplicates. At the same time, underprivileged communities often lack access to essential medicines.

NEURAMED solves this by creating a **digital medicine inventory system** powered by **AI, OCR, and cloud infrastructure** that:

* Tracks medicines in households
* Sends expiry alerts
* Prevents duplicate purchases
* Enables safe medicine donation through NGOs
* Provides impact analytics on waste reduction

---

# 2. Core Objectives

1. Reduce household medicine wastage
2. Improve access to medicines for underserved communities
3. Digitize home medicine inventories
4. Create a verified and safe redistribution ecosystem
5. Provide analytics for public health insights

---

# 3. Technology Stack

## Frontend

Framework: **Next.js**

Languages:

* HTML
* CSS
* JavaScript

Libraries:

* Tailwind CSS
* Chart.js (analytics)
* Axios (API communication)

Purpose:

* User interface
* Medicine dashboard
* Upload system
* Donation interface

---

## Backend

Framework: **Node.js + Express**

Responsibilities:

* API creation
* OCR processing
* Business logic
* Medicine verification
* Donation workflow
* Database communication

---

## Database

Platform: **Firebase**

Services used:

### Firebase Authentication

User login and session management.

### Firestore Database

Stores structured project data.

### Firebase Storage

Stores uploaded medicine images.

---

## AI / Machine Learning

### Google Vision OCR

Extracts text from medicine packaging images.

### AI Logic Layer

Processes OCR text and detects:

* Medicine name
* Expiry date
* Batch information
* Duplicate medicines
* Donation eligibility

---

# 4. System Architecture

```
User (Household)
        ↓
Frontend (Next.js)
        ↓
Backend APIs (Express)
        ↓
AI Processing Layer
        ↓
Database (Firebase Firestore)
        ↓
Donation & Alert Engine
        ↓
NGO + Pharmacist Verification
        ↓
Analytics & Impact Dashboard
```

---

# 5. Core System Modules

## 1. User Authentication System

Users must create accounts to manage their medicine inventory.

### Features

* Email signup/login
* Google authentication
* Secure user sessions

### Tools Used

* Firebase Authentication
* JWT session tokens

### User Data Stored

```
users
   userId
      name
      email
      phone
      createdAt
```

---

# 6. Medicine Upload System

Users upload an image of their medicine packaging.

The system extracts information automatically.

### Flow

```
User uploads image
        ↓
Image stored in Firebase Storage
        ↓
Image sent to Google Vision OCR
        ↓
OCR returns extracted text
        ↓
AI parses text
        ↓
Medicine details stored in database
```

### Extracted Information

* Medicine name
* Expiry date
* Batch number
* Composition (optional)

---

# 7. AI Processing Layer

The AI system performs multiple tasks.

## OCR Text Extraction

Uses **Google Vision API** to extract raw text from medicine packaging.

Example OCR Output:

```
PARACETAMOL
EXP: 10/2026
Batch No: A12
```

---

## Medicine Identification

AI processes OCR text to detect:

* medicine name
* expiry date
* brand

---

## Duplicate Detection

Checks existing inventory.

Logic:

```
IF medicine_name exists in user inventory
   show duplicate warning
```

---

## Donation Eligibility Check

Conditions:

```
medicine not expired
medicine sealed
medicine valid
```

If valid → donation allowed.

---

# 8. Digital Medicine Inventory

Every user has a dashboard showing all medicines.

### Inventory Fields

```
medicineId
userId
medicineName
expiryDate
quantity
status
imageURL
createdAt
```

### Status Types

* Safe
* Expiring Soon
* Expired

---

# 9. Expiry Monitoring System

Backend automatically checks expiry dates.

### Alert Conditions

```
Expiry in 30 days
Expiry in 7 days
Expired
```

### Notification Examples

```
⚠ Your cough syrup expires in 7 days
⚠ Paracetamol expired yesterday
```

---

# 10. Donation System

Users can donate unused medicines.

### Donation Workflow

```
User selects medicine
        ↓
Click "Donate"
        ↓
Donation request created
        ↓
NGO receives request
        ↓
Pharmacist verification
        ↓
Medicine approved or rejected
        ↓
Distribution to patients
```

---

# 11. NGO & Pharmacist Verification

To ensure safety, medicines must pass verification.

### Checks

* expiry validity
* packaging condition
* medicine type

### Verification Flow

```
Donation Request
      ↓
NGO review
      ↓
Pharmacist inspection
      ↓
Approval
```

---

# 12. Analytics Dashboard

Shows impact of the platform.

### Metrics

* medicines saved from expiry
* number of donations
* people helped
* environmental impact

### Tools Used

Chart.js

---

# 13. Database Design

## Firestore Collections

```
users
medicines
donations
ngos
analytics
```

---

## Users Collection

```
users
   userId
      name
      email
      phone
      createdAt
```

---

## Medicines Collection

```
medicines
   medicineId
      userId
      medicineName
      expiryDate
      quantity
      status
      imageURL
      createdAt
```

---

## Donations Collection

```
donations
   donationId
      medicineId
      userId
      ngoId
      status
      requestDate
```

Status Types:

* pending
* approved
* rejected
* delivered

---

## NGO Collection

```
ngos
   ngoId
      name
      location
      verified
      contact
```

---

# 14. Project Folder Structure

```
neuramed
│
├── frontend
│   ├── pages
│   │   ├── index.js
│   │   ├── login.js
│   │   ├── dashboard.js
│   │   ├── upload.js
│   │   ├── donate.js
│   │   └── analytics.js
│   │
│   ├── components
│   │   ├── Navbar.js
│   │   ├── MedicineCard.js
│   │   ├── UploadForm.js
│   │   ├── AlertBox.js
│   │   └── DonationCard.js
│   │
│   ├── styles
│   │   └── global.css
│   │
│   └── utils
│       └── api.js
│
├── backend
│   ├── server.js
│   │
│   ├── routes
│   │   ├── medicineRoutes.js
│   │   ├── authRoutes.js
│   │   └── donationRoutes.js
│   │
│   ├── controllers
│   │   ├── medicineController.js
│   │   ├── authController.js
│   │   └── donationController.js
│   │
│   ├── services
│   │   ├── ocrService.js
│   │   └── aiProcessing.js
│   │
│   └── config
│       └── firebaseConfig.js
│
└── README.md
```

---

# 15. API Endpoints

## Authentication

```
POST /api/signup
POST /api/login
GET /api/user
```

---

## Medicines

```
POST /api/uploadMedicine
GET /api/getMedicines
DELETE /api/deleteMedicine
```

---

## Donations

```
POST /api/donateMedicine
GET /api/donationStatus
GET /api/ngoRequests
```

---

# 16. Security & Compliance

Safety is critical for medicine redistribution.

### Measures

* pharmacist verification
* NGO approval
* restricted medicines filtering
* audit logs

---



# 18. Expected Impact

NEURAMED will help:

* reduce medicine wastage
* improve healthcare accessibility
* support NGOs
* reduce environmental waste

---

# 19. Demo Flow (Hackathon)

1. User logs into platform
2. Uploads medicine image
3. OCR detects medicine
4. Medicine added to dashboard
5. Expiry alert generated
6. User donates medicine
7. NGO verification simulated
8. Analytics dashboard updated

---
