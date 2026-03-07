# Secure Print System 🚧

A QR-based smart document printing system that allows customers to upload PDF files directly to a shop printer by scanning a QR code.  
The shopkeeper can review and approve print requests from a dashboard.

This project is currently **under development**.

---

## 📌 Overview

In many print shops, customers usually send files through messaging apps like WhatsApp.  
This creates several problems:

- File confusion between customers
- Privacy concerns
- Manual cost calculation
- Difficulty tracking print jobs
- Poor file management

The **Secure Print System** solves these problems by providing a structured and secure way to submit print requests.

---

## 🚀 Key Idea

Customers simply:

1. Scan a QR code
2. Upload PDF documents
3. See automatic page count and cost
4. Send a print request

The shopkeeper receives the request in a dashboard and can approve or deny it.

Each print request is assigned a **unique token number** to avoid confusion between customers.

---

## 🧩 Features

### Customer Side

- QR code based printer access
- Multiple PDF upload
- PDF preview
- Delete uploaded files
- Automatic PDF page detection
- Automatic printing cost calculation
- Token-based job identification
- Live print request status

### Shopkeeper Side

- Print job dashboard
- View token number for each request
- Display total pages and cost
- Approve or deny print requests

---

## 🔐 Security & Privacy

The system improves privacy compared to traditional file sharing methods.

- Customers **do not share phone numbers**
- Files are **uploaded directly to the printing system**
- Documents are **not sent through messaging apps**
- Each print request is identified by a **unique token**
- Files can be **automatically removed after printing** (future improvement)

This ensures better **data security and customer privacy**.

---

## ⚙️ Tech Stack

### Frontend

- HTML
- CSS
- JavaScript
- PDF.js (for detecting PDF pages)

### Backend

- Node.js
- Express.js

### Tools

- Git
- GitHub
- ngrok (for exposing local server)

---

## 🔄 System Workflow

### Customer Workflow
Scan QR Code
↓
Upload PDF documents
↓
System detects pages automatically
↓
Cost calculated automatically
↓
Customer sends print request
↓
Token generated
↓
Waiting for shopkeeper approval

---

### Shopkeeper Workflow
Customer sends print request
↓
Shopkeeper dashboard receives job
↓
Token + pages + cost displayed
↓
Approve or deny request
↓
Print document

---

## 📂 Project Structure
secure-print-system
│
├── public
│ ├── index.html
│ ├── shopkeeper.html
│ └── assets
│
├── server.js
├── package.json
├── printerMap.json
└── README.md

---

## 🔧 Setup Instructions

### 1️⃣ Clone the repository
git clone https://github.com/ansika-patti/secure-print-system.git

### 2️⃣ Install dependencies
npm install

### 3️⃣ Start the server
node server.js

### 4️⃣ Expose the server (optional)

Using ngrok:
ngrok http 3000

---

## 📈 Future Improvements

- Online payment integration
- Real-time print queue system
- Automatic printer integration
- Push notifications for new jobs
- Admin dashboard with analytics
- Automatic file deletion after printing

---

## 🎯 Goal

The goal of this project is to create a **secure and efficient document printing workflow** that reduces manual effort and improves customer privacy in print shops.

---

## 👨‍💻 Author

Developed by **Ansika Patti**

Project Status: **🚧 Ongoing Development**
