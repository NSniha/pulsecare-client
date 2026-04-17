# PulseCare — Blood Donation Application (MERN)

PulseCare is a blood donation platform that connects **donors**, **volunteers**, and **admins** to manage blood donation requests efficiently.  
It supports donor registration, donor search, blood donation request management, role-based dashboards, and funding tracking.

---

## 🔗 Live Links
- **Client Live Site:** https://pulsecare-client.netlify.app
- **Server Live API:** https://pulsecare-server.onrender.com/

---

## 🎯 Purpose
The main goal of PulseCare is to provide a simple and recruiter-friendly interface to:
- Find blood donors by location and blood group
- Create and manage blood donation requests
- Assign donors to requests (pending → inprogress → done/canceled)
- Control access using role-based permissions (donor/volunteer/admin)

---

## ✨ Key Features
### Public
- Home page with CTA (Join as Donor / Search Donors)
- View **all pending donation requests**
- Search donors by **blood group + district + upazila**

### Authentication
- Email & password registration / login
- Default role: **donor**
- JWT-based private route protection

### Donor Dashboard
- Profile view & update (email locked)
- Create donation request (blocked user cannot create)
- My donation requests table with filtering & pagination
- Request lifecycle management (inprogress → done/canceled)

### Admin Dashboard
- Statistics cards: total donors, total funding, total requests
- All users management:
  - Block / Unblock users
  - Promote user to Volunteer / Admin
- All requests management with filtering & pagination

### Volunteer Dashboard
- View all requests
- Can only update **donation status** (restricted actions)

### Funding (Challenge)
- Funding records list
- Stripe payment intent endpoint (ready for Stripe Elements integration)

---

## 🧩 Tech Stack
- **Client:** React (Vite), React Router DOM, TailwindCSS
- **Server:** Node.js, Express.js, MongoDB (Mongoose), JWT
- **Payments:** Stripe (Payment Intent API)

---

## 📦 NPM Packages Used

### Client
- react
- react-dom
- react-router-dom
- react-hook-form
- axios
- lucide-react
- tailwindcss

### Server
- express
- cors
- dotenv
- mongoose
- jsonwebtoken
- bcryptjs
- stripe

---

## 🔐 Environment Variables

### Client `.env`
Create a file named `.env` inside `client/`:

```env
VITE_SERVER_URL=https://pulsecare-client.netlify.app
VITE_IMGBB_KEY=
