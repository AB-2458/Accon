# 🚀 Accuon Full-Stack Website

A modern, production-ready corporate website for **Accuon**, a cybersecurity and technology solutions company. Built with the MERN stack (MongoDB, Express, React, Node.js).

## ✨ Features

- **Responsive Frontend**: Mobile-first design using React + Vite + Tailwind CSS.
- **Dynamic Animations**: Smooth interactions powered by Framer Motion.
- **Admin Panel**: Secure dashboard for managing News, Clients, Services, and Certifications.
- **Authentication**: JWT-based secure login for administrative access.
- **Contact System**: Functional contact form with database storage and email notifications (Nodemailer).
- **SEO Optimized**: Meta tags, semantic HTML, and fast loading.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Axios, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **Security**: JWT, BcryptJS, Helmet.js.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and Email credentials
npm run setup # Creates initial admin user
npm start
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔐 Admin Credentials (Default)
- **URL**: `/admin/login`
- **Email**: `admin@accuon.com`
- **Password**: `adminpassword123`

## 📁 Project Structure

```text
├── backend/
│   ├── controllers/    # Request logic
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth & error handling
│   └── server.js      # Entry point
└── frontend/
    ├── src/
    │   ├── components/ # Reusable UI
    │   ├── pages/      # Route components
    │   ├── services/   # API calls
    │   └── context/    # State management
    └── index.html      # SEO & Fonts
```

## 📄 License
MIT
