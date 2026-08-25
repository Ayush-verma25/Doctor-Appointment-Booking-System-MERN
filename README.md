# 🏥 Doctor Appointment Booking System (MERN)

A full-stack Doctor Appointment Booking System built using the MERN stack (MongoDB, Express, React, Node.js) that allows patients to browse doctors, book appointments, and make secure payments via Razorpay.

This system includes three separate modules:

- **Frontend (User Side)** – for patients to register, browse doctors, and book appointments.
- **Admin Panel** – for managing doctors, appointments, and users.
- **Backend (API)** – for handling all server-side logic, authentication, and payment integration.

---

## 🚀 Features

### 👨‍⚕️ User Side (Frontend)
- Secure user authentication using JWT
- Browse and search for doctors by specialization
- View doctor profiles, timings, and fees
- Book appointments directly through the platform
- Razorpay payment gateway integration for online payments
- View past and upcoming appointments
- Responsive UI built with React + Tailwind CSS

### 🧑‍💼 Admin Panel
- Admin login with secure authentication
- Manage doctor and patient records
- Approve or reject new doctor registrations
- View and manage all appointments
- Dashboard analytics (appointments, users, doctors)

### ⚙️ Backend (API)
- RESTful APIs built with Node.js and Express.js
- MongoDB database with Mongoose
- JWT-based authentication for users and admins
- Razorpay integration for secure payments
- Role-based access control (Admin / User / Doctor)
- Error handling and API validation with middleware

---

## 🧩 Tech Stack

| Category | Technology Used |
|---|---|
| Frontend | React.js, Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT (JSON Web Token) |
| Payment Gateway | Razorpay |
| State Management | React Hooks / Context API |
| Deployment | Render |

---

## 🔗 Project Links

| Module | Link |
|---|---|
| 🌐 Frontend (User App) | https://doctor-appointment-booking-system-mern-vct1.onrender.com |
| ⚙️ Backend (API) | https://doctor-appointment-booking-system-mern.onrender.com |
| 🛠️ Admin Panel | https://doctor-appointment-booking-system-mern-2951.onrender.com |

---

## 📁 Project Structure

```
Doctor-Appointment-Booking-System-MERN/
│
├── backend/                 # Express + MongoDB API
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── middlewares/
│   └── server.js
│
├── frontend/                # React user interface
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.js
│
├── admin/                   # Admin panel (React)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│
└── README.md
```

---

## 💳 Razorpay Payment Integration

The app uses the Razorpay API for handling appointment payments securely. You can create a test account on the Razorpay Dashboard and generate your `KEY_ID` and `SECRET` for the `.env` configuration.

## 🔐 Authentication

JWT tokens are generated at login and stored in HTTP-only cookies or local storage. Middleware validates tokens for protected routes (appointments, admin actions, etc.).

---

## 📈 Future Enhancements

- Real-time doctor availability calendar sync
- Email/SMS notifications
- Prescription uploads and downloads
- Chat or video consultation integration
- Admin dashboard analytics using Chart.js

---

## 🤝 Contributing

Contributions are welcome! Please fork this repository and submit a pull request for review.

## 🧑‍💻 Author

**Ayush Verma**
MERN Stack Developer
[LinkedIn](https://www.linkedin.com/in/ayush-verma-2b8223329/) · [GitHub](https://github.com/Ayush-verma25)

## 📜 License

This project is licensed under the MIT License – see the LICENSE file for details.
