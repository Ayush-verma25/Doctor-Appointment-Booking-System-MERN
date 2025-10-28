🏥 Doctor Appointment Booking System (MERN)

A full-stack Doctor Appointment Booking System built using the MERN stack (MongoDB, Express, React, Node.js) that allows patients to interact with doctors, book appointments, and make secure payments via Razorpay.

This system includes three separate modules:

Frontend (User Side) – for patients to register, browse doctors, and book appointments.

Admin Panel – for managing doctors, appointments, and users.

Backend (API) – for handling all server-side logic, authentication, and payment integration.

🚀 Features
👨‍⚕️ User Side (Frontend)

Secure User Authentication using JWT

Browse and search for doctors by specialization

View doctor profiles, timings, and fees

Book appointments directly through the platform

Razorpay Payment Gateway integration for online payments

View past and upcoming appointments

Responsive UI built with React + TailwindCSS


🧑‍💼 Admin Panel

Admin login with secure authentication

Manage doctor and patient records

Approve or reject new doctor registrations

View and manage all appointments

Dashboard analytics (appointments, users, doctors)


⚙️ Backend (API)

RESTful APIs built with Node.js and Express.js

MongoDB database with Mongoose

JWT-based authentication for users and admins

Razorpay integration for secure payments

Role-based access control (Admin / User / Doctor)

Error handling and API validation with middleware

🧩 Tech Stack
Category	Technology Used
Frontend	React.js, TailwindCSS, Axios, React Router
Backend	Node.js, Express.js
Database	MongoDB, Mongoose
Authentication	JWT (JSON Web Token)
Payment Gateway	Razorpay
State Management	React Hooks / Context API
Deployment	(e.g., Vercel, Render, or Netlify + Railway)

🔗 Project Links
Module	Repository / Deployment Link

🌐 Frontend (User App)	https://doctor-appointment-booking-system-mern-vct1.onrender.com

⚙️ Backend (API)	https://doctor-appointment-booking-system-mern.onrender.com

🛠️ Admin Panel	https://doctor-appointment-booking-system-mern-2951.onrender.com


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


💳 Razorpay Payment Integration

The app uses Razorpay API for handling appointment payments securely.
You can create a test account at Razorpay Dashboard
 and generate your KEY_ID and SECRET for the .env configuration.

🔐 Authentication

JWT Tokens are generated at login and stored in HTTP-only cookies or local storage.

Middleware validates tokens for protected routes (appointments, admin actions, etc.).

📈 Future Enhancements

Doctor availability calendar sync

Email/SMS notifications

Prescription uploads and downloads

Chat or video consultation integration

Admin dashboard analytics using Chart.js

📷 Screenshots (Optional)

(Add screenshots here of your app UI once ready)

🤝 Contributing

Contributions are welcome!
Please fork this repository and submit a pull request for review.

🧑‍💻 Author

Ayush Verma
💼 MERN Stack Developer
🌍 Portfolio Website
 | 💌 LinkedIn
 | 🐙 GitHub

📜 License

This project is licensed under the MIT License – see the LICENSE
 file for details.

Would you like me to make a version with badges and icons (for GitHub aesthetic appeal — e.g., tech stack badges, deploy status, etc.)? It makes the README look more professional.
