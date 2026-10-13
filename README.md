# 🩺 Prescripto — Doctor Appointment Booking System (MERN)

A full-stack doctor appointment booking platform built with the **MERN stack** (MongoDB, Express, React, Node.js). Patients can browse doctors by speciality, book time slots and pay online with **Razorpay**. Admins and doctors manage everything from a separate dashboard.

The project is made of **three independent apps** that share one REST API:

| App | Folder | Audience | Default URL |
| --- | --- | --- | --- |
| Patient website | [`client/`](./client) | Patients | `http://localhost:5173` |
| Admin & Doctor panel | [`admin/`](./admin) | Admin and doctors | `http://localhost:5174` |
| REST API | [`Server/`](./Server) | Used by both frontends | `http://localhost:4000` |

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Database Models](#-database-models)
- [Authentication](#-authentication)
- [Booking & Payment Flow](#-booking--payment-flow)
- [API Reference](#-api-reference)
- [Frontend Routes](#-frontend-routes)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Known Limitations & Improvements](#-known-limitations--improvements)
- [License](#-license)

---

## ✨ Features

### 👤 Patient website (`client`)
- Register / log in with email and password (JWT-based sessions)
- Browse all doctors, filter by **speciality** (General physician, Gynecologist, Dermatologist, Pediatricians, Neurologist, Gastroenterologist)
- View doctor profile: degree, experience, about, fees, availability
- **Slot-based booking**: the next 7 days, 30-minute slots between 10:00 and 21:00; already booked slots are hidden
- See related doctors from the same speciality
- **My Appointments**: view, cancel, and pay for appointments (status shown as Paid / Cancelled / Completed)
- **Online payment** through Razorpay checkout
- **My Profile**: edit name, phone, address, gender, date of birth and profile picture (uploaded to Cloudinary)
- Static pages: Home, About, Contact
- Responsive UI with toast notifications

### 🛠️ Admin panel (`admin` → Admin login)
- Secure admin login (credentials come from environment variables)
- **Dashboard**: total doctors, appointments, patients and the 5 latest appointments
- **Add Doctor** with photo upload (Cloudinary), speciality, degree, experience, fees, about and address
- **Doctors List** with a one-click availability toggle
- **All Appointments**: view every appointment and cancel any of them (the doctor's slot is released automatically)

### 🧑‍⚕️ Doctor panel (`admin` → Doctor login)
- Doctor login using the credentials created by the admin
- **Dashboard**: earnings, appointments, unique patients, latest bookings
- **Appointments**: list of the doctor's bookings with *Mark as completed* and *Cancel* actions
- **Profile**: update fees, address and availability

---

## 🧰 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** (client + admin) | React 19, Vite 7, React Router 7, Tailwind CSS 3, Axios, React-Toastify, Context API |
| **Backend** | Node.js (ES Modules), Express 5, Mongoose 8 |
| **Database** | MongoDB (database name: `prescripto`) |
| **Auth & security** | JSON Web Tokens (`jsonwebtoken`), `bcrypt` password hashing, `validator` input checks |
| **File uploads** | Multer → Cloudinary |
| **Payments** | Razorpay (Orders API + Checkout) |
| **Tooling** | ESLint 9, PostCSS/Autoprefixer, Nodemon |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    P[Patient<br/>client :5173] -->|REST + token header| API
    A[Admin / Doctor<br/>admin :5174] -->|REST + atoken / dtoken header| API
    API[Express API<br/>Server :4000] --> DB[(MongoDB<br/>prescripto)]
    API --> CLD[Cloudinary<br/>images]
    API --> RZP[Razorpay<br/>orders]
    P -->|Checkout.js| RZP
```

The API is split into three routers, each protected by its own JWT middleware:

```
/api/user    → patients     (authUser)
/api/doctor  → doctors      (authDoctor)
/api/admin   → administrator (authAdmin)
```

---

## 📂 Project Structure

```
Doctor Appointment Booking System MERN/
├── Server/                     # Express REST API
│   ├── config/
│   │   ├── mongodb.js          # Mongoose connection
│   │   └── cloudinary.js       # Cloudinary configuration
│   ├── controllers/
│   │   ├── adminController.js  # add doctor, admin login, dashboard, appointments
│   │   ├── doctorController.js # doctor login, appointments, dashboard, profile
│   │   └── userController.js   # register/login, profile, booking, payments
│   ├── middlewares/
│   │   ├── authAdmin.js        # verifies `atoken`
│   │   ├── authDoctor.js       # verifies `dtoken`, injects docId
│   │   ├── authUser.js         # verifies `token`, injects userId
│   │   └── multer.js           # multipart/form-data handling
│   ├── models/
│   │   ├── userModel.js
│   │   ├── doctorModel.js
│   │   └── appointementModel.js
│   ├── routes/
│   │   ├── adminRoute.js
│   │   ├── doctorRoute.js
│   │   └── userRoute.js
│   └── server.js               # app entry point
│
├── client/                     # Patient website (Vite + React)
│   └── src/
│       ├── assets/             # images, icons, sample doctor data (assets.js)
│       ├── components/         # Navbar, Header, Banner, Footer, SpecialityMenu,
│       │                       # TopDoctors, RelatedDoctors
│       ├── context/AppContext.jsx   # doctors, token, user profile, backend URL
│       └── pages/              # Home, Doctors, Appointment, MyAppointments,
│                               # MyProfile, Login, About, Contact
│
└── admin/                      # Admin + Doctor dashboard (Vite + React)
    └── src/
        ├── assets/
        ├── components/         # Navbar, Sidebar (changes by role)
        ├── context/            # AdminContext, DoctorContext, AppContext
        └── pages/
            ├── Admin/          # Dashboard, AllApointements, AddDoctor, DoctorsList
            ├── Doctor/         # DoctorDashboard, DoctorsAppointments, DoctorProfile
            └── Login.jsx       # Admin / Doctor toggle login
```

---

## 🗄️ Database Models

### `user`
| Field | Type | Notes |
| --- | --- | --- |
| `name` | String | required |
| `email` | String | required, unique |
| `password` | String | bcrypt hash |
| `image` | String | default base64 avatar, replaced by a Cloudinary URL |
| `phone` | String | default `"0000000000"` |
| `address` | Object | `{ line1, line2 }` |
| `gender` | String | default `"Not Selected"` |
| `dob` | String | default `"Not Selected"` |

### `doctor`
| Field | Type | Notes |
| --- | --- | --- |
| `name`, `email`, `password` | String | email unique, password hashed |
| `image` | String | Cloudinary URL |
| `speciality`, `degree`, `experience`, `about` | String | required |
| `fees` | Number | required |
| `available` | Boolean | default `true` |
| `address` | Object | `{ line1, line2 }` |
| `date` | Number | creation timestamp |
| `slots_booked` | Object | `{ "D_M_YYYY": ["10:00 AM", "10:30 AM"] }` — default `{}` |

### `appointement`
| Field | Type | Notes |
| --- | --- | --- |
| `userId`, `docId` | String | references to user / doctor |
| `slotDate` | String | format `D_M_YYYY` (e.g. `28_10_2025`) |
| `slotTime` | String | e.g. `10:30 AM` |
| `userData`, `docData` | Object | snapshot of patient and doctor at booking time |
| `amount` | Number | doctor's fees at booking time |
| `date` | Number | booking timestamp |
| `cancelled` | Boolean | default `false` |
| `payment` | Boolean | default `false` |
| `isCompleted` | Boolean | default `false` |

> Timestamps (`createdAt`, `updatedAt`) are enabled on appointments.

---

## 🔐 Authentication

Authentication is stateless JWT. The token is stored in `localStorage` and sent in a **custom request header** (not `Authorization: Bearer`).

| Role | Header | localStorage key | Token payload |
| --- | --- | --- | --- |
| Patient | `token` | `token` | `{ id: user._id }` |
| Doctor | `dtoken` | `dToken` | `{ id: doctor._id }` |
| Admin | `atoken` | `aToken` | `ADMIN_EMAIL + ADMIN_PASSWORD` (compared against env on every request) |

Middlewares inject the authenticated id into the request (`req.body.userId` or `req.body.docId`), so controllers never trust an id sent by the client.

---

## 💳 Booking & Payment Flow

```mermaid
sequenceDiagram
    participant U as Patient (client)
    participant S as Express API
    participant DB as MongoDB
    participant R as Razorpay

    U->>S: POST /api/user/book-appointment {docId, slotDate, slotTime}
    S->>DB: check doctor.available + slots_booked
    S->>DB: save appointment, push slot into doctor.slots_booked
    S-->>U: Appointment booked

    U->>S: POST /api/user/payment-razorpay {appointmentId}
    S->>R: orders.create(amount × 100, currency, receipt=appointmentId)
    S-->>U: order
    U->>R: Razorpay Checkout (order_id)
    R-->>U: payment response
    U->>S: POST /api/user/verifyRazorpay {razorpay_order_id, ...}
    S->>R: orders.fetch(order_id)
    S->>DB: appointment.payment = true (if status = paid)
    S-->>U: Payment successful
```

**Cancellation** (by patient, doctor or admin) sets `cancelled = true` and removes the time from the doctor's `slots_booked`, making the slot bookable again.

---

## 📡 API Reference

Base URL: `http://localhost:4000` — all responses are JSON shaped as `{ success: boolean, message?: string, ...data }`.

### 👤 User — `/api/user`

| Method | Endpoint | Auth | Body / Notes |
| --- | --- | --- | --- |
| POST | `/register` | – | `name`, `email`, `password` (min 8 chars) → returns `token` |
| POST | `/login` | – | `email`, `password` → returns `token` |
| GET | `/get-profile` | `token` | Returns `userData` (without password) |
| POST | `/update-profile` | `token` | `multipart/form-data`: `name`, `phone`, `address` (JSON string), `dob`, `gender`, optional `image` |
| POST | `/book-appointment` | `token` | `docId`, `slotDate`, `slotTime` |
| GET | `/appointments` | `token` | Appointments of the logged-in user |
| POST | `/cancel-appointment` | `token` | `appointmentId` (must belong to the user) |
| POST | `/payment-razorpay` | `token` | `appointmentId` → creates a Razorpay order |
| POST | `/verifyRazorpay` | `token` | `razorpay_order_id` → marks appointment as paid |

### 🧑‍⚕️ Doctor — `/api/doctor`

| Method | Endpoint | Auth | Body / Notes |
| --- | --- | --- | --- |
| GET | `/list` | – | All doctors (password and email excluded) |
| POST | `/login` | – | `email`, `password` → returns `token` |
| GET | `/appointments` | `dtoken` | Appointments of the logged-in doctor |
| POST | `/complete-appointment` | `dtoken` | `appointmentId` |
| POST | `/cancel-appointment` | `dtoken` | `appointmentId` |
| GET | `/dashboard` | `dtoken` | `earnings`, `appointments`, `patients`, `latestAppointments` |
| GET | `/profile` | `dtoken` | Doctor profile (without password) |
| POST | `/update-profile` | `dtoken` | `fees`, `address`, `available` |

### 🛠️ Admin — `/api/admin`

| Method | Endpoint | Auth | Body / Notes |
| --- | --- | --- | --- |
| POST | `/login` | – | `email`, `password` (must match `ADMIN_EMAIL` / `ADMIN_PASSWORD`) |
| POST | `/add-doctor` | `atoken` | `multipart/form-data`: `name`, `email`, `password`, `speciality`, `degree`, `experience`, `about`, `fees`, `address` (JSON string), `image` |
| POST | `/all-doctors` | `atoken` | All doctors (without passwords) |
| POST | `/change-availability` | `atoken` | `docId` — toggles availability |
| GET | `/appointments` | `atoken` | All appointments |
| POST | `/cancel-appointment` | `atoken` | `appointmentId` |
| GET | `/dashboard` | `atoken` | `doctors`, `appointements`, `patients`, `latestAppointments` |

### Health check
`GET /` → `API is Working`

---

## 🧭 Frontend Routes

**Patient website (`client`)**

| Path | Page |
| --- | --- |
| `/` | Home (hero, speciality menu, top doctors, banner) |
| `/doctors` and `/doctors/:speciality` | Doctors listing with speciality filter |
| `/appointment/:docId` | Doctor details + slot booking |
| `/my-appointments` | Patient's appointments, payment, cancellation |
| `/my-profile` | View / edit profile |
| `/login` | Register / login |
| `/about`, `/contact` | Static pages |

**Admin & Doctor panel (`admin`)**

| Path | Role | Page |
| --- | --- | --- |
| `/admin-dashboard` | Admin | Stats overview |
| `/all-appointments` | Admin | All appointments |
| `/add-doctor` | Admin | Add a new doctor |
| `/doctors-list` | Admin | Doctors + availability toggle |
| `/doctor-dashboard` | Doctor | Earnings and latest bookings |
| `/doctor-appointments` | Doctor | Manage appointments |
| `/doctor-profile` | Doctor | Edit fees / address / availability |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or newer
- A [MongoDB](https://www.mongodb.com/) database (local or MongoDB Atlas)
- A free [Cloudinary](https://cloudinary.com/) account (image storage)
- A [Razorpay](https://razorpay.com/) account — test mode keys are enough

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd "Doctor Appointment Booking System MERN"
```

### 2. Set up the backend
```bash
cd Server
npm install
```
Create `Server/.env` (see [Environment Variables](#-environment-variables)), then:
```bash
npm run server      # development (nodemon)
# or
npm start           # production
```
The API starts on **http://localhost:4000**.

### 3. Set up the patient website
```bash
cd client
yarn install        # or: npm install
```
Create `client/.env`, then:
```bash
yarn dev            # or: npm run dev
```
Open **http://localhost:5173**.

### 4. Set up the admin / doctor panel
```bash
cd admin
yarn install        # or: npm install
```
Create `admin/.env`, then:
```bash
yarn dev            # or: npm run dev
```
Open **http://localhost:5174**.

### 5. First run checklist
1. Log in to the admin panel with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
2. Go to **Add Doctor** and create a few doctors (there is no seed script).
3. Open the patient website, register a user and book an appointment.
4. Log in to the admin panel again, this time choosing **Doctor**, to manage that doctor's bookings.

---

## 🔧 Environment Variables

### `Server/.env`

```env
PORT=4000

# MongoDB — do NOT include a database name; the app appends "/prescripto" itself
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret

# Admin login credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=choose_a_strong_password

# JWT
JWT_SECRET=a_long_random_string

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
CURRENCY=INR
```

> ℹ️ The connection code builds the URL as `` `${MONGODB_URI}/prescripto` ``, so `MONGODB_URI` must **not** end with a slash, database name or query string.

### `client/.env`

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
```

### `admin/.env`

```env
VITE_BACKEND_URL=http://localhost:4000
```

> ⚠️ **Never commit real `.env` files.** See the security notes below.

---

## 📜 Available Scripts

| Folder | Command | Description |
| --- | --- | --- |
| `Server` | `npm run server` | Start API with Nodemon (auto-reload) |
| `Server` | `npm start` | Start API with Node |
| `client` / `admin` | `yarn dev` / `npm run dev` | Start Vite dev server |
| `client` / `admin` | `yarn build` / `npm run build` | Production build into `dist/` |
| `client` / `admin` | `yarn preview` / `npm run preview` | Preview the production build |
| `client` / `admin` | `yarn lint` / `npm run lint` | Run ESLint |

---

## ⚠️ Known Limitations & Improvements

This is a learning / portfolio-grade project. Before using it in production, consider the following:

**Security**
- [ ] **`.gitignore` does not cover `Server/.env`.** The root `.gitignore` only lists `node_modules`, so the backend `.env` (database, Cloudinary, JWT and Razorpay secrets) can be committed by accident. Add `.env` to the root `.gitignore`, and rotate any secret that was ever pushed.
- [ ] The **admin JWT payload is `email + password`**. JWT payloads are only base64-encoded (not encrypted), so anyone holding the token can read the admin password. Sign `{ role: "admin" }` instead.
- [ ] JWTs are issued **without an expiry** (`expiresIn`).
- [ ] CORS is open to every origin (`app.use(cors())`) — restrict it to the client and admin URLs.
- [ ] No rate limiting on login endpoints; no file type / size limits on uploads (Multer temp files are not cleaned up after the Cloudinary upload).
- [ ] `verifyRazorpay` trusts the order status fetched from Razorpay but does not validate the payment signature or confirm that the order belongs to the requesting user.

**Functionality**
- [ ] Slot booking is a read-modify-write on `slots_booked`; two simultaneous requests could book the same slot. Use an atomic update (`$addToSet` with a condition) or a unique index.
- [ ] Cancelling a **paid** appointment does not trigger a Razorpay refund.
- [ ] The currency symbol in the UI is hard-coded to `$`, while Razorpay uses the `CURRENCY` variable.
- [ ] The `razorpay_logo` and `stripe_logo` assets exist, but only Razorpay is implemented.
- [ ] No automated tests (`npm test` is a placeholder).
- [ ] Email / SMS notifications, reviews and ratings, doctor-defined working hours and patient medical history are natural next features.

---

## 📸 Screenshots

_Add screenshots of the patient site, admin dashboard and doctor panel here._

```
docs/screenshots/home.png
docs/screenshots/booking.png
docs/screenshots/admin-dashboard.png
```

---

## 📄 License

The backend `package.json` declares the **ISC** license. Add a `LICENSE` file to the repository root to make the terms explicit.

---

## 🙌 Acknowledgements

- [Cloudinary](https://cloudinary.com/) for image hosting
- [Razorpay](https://razorpay.com/) for the payment gateway
- [Tailwind CSS](https://tailwindcss.com/) and [Vite](https://vitejs.dev/) for the frontend tooling
