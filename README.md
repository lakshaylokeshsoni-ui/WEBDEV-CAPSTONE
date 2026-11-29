# 🏢 SocietyHub – Apartment Society Management System

SocietyHub is a full-stack web application designed to simplify and digitize apartment society management. It provides a centralized platform for residents, security guards, and administrators to manage daily society activities efficiently.

## 🚀 Features

### 👤 Resident
- Secure registration and login
- View society notices and announcements
- Submit and track complaints
- View maintenance dues
- Generate visitor passes

### 🛡️ Security Guard
- Secure guard login
- View and verify visitor passes
- Manage visitor entry verification

### 👨‍💼 Admin
- Secure admin login
- Create and manage guard accounts
- Manage society notices
- Monitor complaints
- Manage maintenance dues
- Oversee visitor management

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Context API
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt

## 📂 Project Structure

```text
SocietyHub/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── api.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/lakshaylokeshsoni-ui/SocietyHub.git
cd SocietyHub
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
ACCESS_TOKEN_MINUTES=15
REFRESH_TOKEN_DAYS=7
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## 🔐 Authentication & Security

- JWT-based authentication
- Access and refresh token mechanism
- Password hashing using bcrypt
- Role-based authorization
- Protected API routes
- Separate permissions for Residents, Guards, and Admins

## 🎯 Project Objective

The main objective of SocietyHub is to reduce manual paperwork, improve communication, streamline visitor management, and make apartment society operations more organized and efficient.

## 🔮 Future Enhancements

- Online maintenance payment integration
- Real-time notifications
- Email and SMS alerts
- Advanced analytics dashboard
- Mobile application support

## 👩‍💻 Author

**Lakshay**

Full Stack Development Project

---

⭐ If you find this project useful, feel free to star the repository!
