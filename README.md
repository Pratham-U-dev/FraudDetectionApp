# 💳 Fraud Detection App

A mobile-friendly fraud detection system built with **React Native (Expo)** for the frontend and **Node.js with Express** for the backend. It connects to an **IBM Watson Machine Learning** deployment to perform real-time fraud prediction for banking transactions. This project was developed as part of a **PBL at SJEC**.

## Features

- Real-time fraud prediction for transaction data
- Mobile-friendly interface built with React Native
- Backend API using Express
- Integration with IBM Watson Machine Learning
- Simple setup for local development and testing

## Tech Stack

### Frontend
- React Native (Expo)
- React Hooks
- `@react-native-picker/picker`
- Fetch API

### Backend
- Node.js
- Express
- IBM Watson Machine Learning API
- CORS
- Body Parser

## Project Structure

```bash
FraudDetectionApp/
├── backend.js              # Node.js backend server
├── App.js                  # Main Expo entry point
├── components/
│   └── FraudForm.js        # Main fraud detection form
├── services/
│   └── api.js              # API request logic
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## How It Works

1. The user enters transaction-related details in the mobile app.
2. The frontend sends the data to the Node.js backend.
3. The backend forwards the request to the IBM Watson Machine Learning deployment.
4. The deployed model returns a prediction.
5. The app displays whether the transaction is likely fraudulent.

IBM Watson Machine Learning supports deployed models that can be invoked through an API, which matches the architecture used in this project. [web:14][web:20]

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/FraudDetectionApp.git
cd FraudDetectionApp
```

### 2. Install dependencies

```bash
npm install
```

If you run into missing package errors, install the required modules manually:

```bash
npm install express cors body-parser node-fetch @react-native-picker/picker
```

## Run the Project

### Start the backend

```bash
node backend.js
```

Expected output:

```bash
✅ Server running on http://localhost:5000
```

### Start the frontend

```bash
npx expo start
```

Expo will open a development page with a QR code. Scan the QR code using the **Expo Go** app on your Android or iOS device to run the application.

## Local Testing Notes

- Make sure your laptop and phone are connected to the **same Wi-Fi network**
- If you are testing on a physical device, replace `localhost` in API calls with your laptop’s local IP address
- Ensure the backend server is running before submitting requests from the app

## Use Case

This application is designed as a simple demonstration of how machine learning can be integrated into a mobile banking workflow to flag suspicious transactions in real time. It is especially useful as an academic project for understanding mobile development, backend APIs, and ML deployment together. [web:12][web:20]

## Learning Outcomes

This project helped in understanding:

- Mobile app development with React Native and Expo
- REST API development with Node.js and Express
- Integration with deployed machine learning models
- End-to-end flow from user input to prediction response

## License

This project is intended for **educational and learning purposes**.
