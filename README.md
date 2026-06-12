# 💳 Fraud Detection App (React Native + Node + IBM Cloud)

A mobile-friendly **Fraud Detection System** built using **React Native (Expo)** for the frontend and **Node.js (Express)** for the backend.  
It integrates with an **IBM Watson Machine Learning** deployment for real-time fraud prediction on banking transactions.
This project was built for PBL assocaited with SJEC
---

## 🧰 Tech Stack

### **Frontend**
- React Native (via Expo)
- React Hooks
- @react-native-picker/picker
- Fetch API

### **Backend**
- Node.js (Express)
- IBM Cloud Machine Learning API
- CORS + Body Parser

---

## 📁 Project Structure

```
FraudDetectionApp/
├── backend.js # Node.js server file
├── App.js # Main entry point (Expo)
├── components/
│ └── FraudForm.js # Core fraud detection form
├── services/
│ └── api.js # (Optional) API call logic
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions (for a new machine)

Follow these steps **after cloning** your repository:

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/FraudDetectionApp.git
cd FraudDetectionApp
```

2️⃣ Install dependencies

Run this once in your project root:
```bash
npm install
```
This installs both frontend (Expo) and backend dependencies from package.json.

If you face missing module errors later, manually install:

```
npm install express cors body-parser node-fetch @react-native-picker/picker
```

## **Start the backend**

Run the Node.js server:
```
node backend.js
```

you should see:
```
✅ server running on http://localhost:5000
```

## **5️⃣ Start the frontend (Expo)**

Launch Expo in development mode:
```
npx expo start
```
You’ll see a QR code.
Open Expo Go app on your Android or iOS device and scan the QR code to view your app.

### Test connectivity between app and backend

Ensure both your phone and your laptop are on the same Wi-Fi.
