# 🇳🇬 EmpowerHub — Nigerian Youth Empowerment Platform

A full-stack, production-ready web application connecting Nigerian youth to government-backed empowerment programs.

---

## 🏗️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js, React Router, Axios       |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB + Mongoose                  |
| Real-time  | Socket.io                           |
| File Upload| Multer + Cloudinary                 |
| Email      | Nodemailer (Gmail)                  |
| Auth       | JWT + bcryptjs                      |

---

## 📁 Project Structure

```
EmpowerHub/
├── backend/
│   ├── middleware/
│   │   └── auth.js           # JWT protect + adminOnly
│   ├── models/
│   │   ├── User.js
│   │   ├── Program.js
│   │   ├── Application.js
│   │   └── index.js          # Donation, Notification, Response, Announcement, ChatMessage
│   ├── routes/
│   │   ├── auth.js
│   │   ├── programs.js
│   │   ├── applications.js
│   │   ├── donations.js
│   │   ├── notifications.js
│   │   ├── announcements.js
│   │   ├── responses.js
│   │   ├── upload.js
│   │   ├── users.js
│   │   └── chat.js
│   ├── utils/
│   │   └── email.js          # Nodemailer helpers
│   ├── server.js             # Express + Socket.io entry
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── Sidebar.js
    │   │   ├── AnnouncementBar.js
    │   │   └── Countdown.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── About.js
    │   │   ├── Contact.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Programs.js
    │   │   ├── ProgramDetail.js
    │   │   ├── DonationPage.js
    │   │   ├── user/
    │   │   │   ├── UserDashboard.js
    │   │   │   ├── MyApplications.js
    │   │   │   ├── ApplyPage.js
    │   │   │   ├── UserNotifications.js
    │   │   │   ├── UserChat.js
    │   │   │   └── UserFeedback.js
    │   │   └── admin/
    │   │       ├── AdminDashboard.js
    │   │       ├── ManagePrograms.js
    │   │       ├── AddProgram.js
    │   │       ├── ApplicationsReview.js
    │   │       ├── AnalyticsDashboard.js
    │   │       ├── AnnouncementsAdmin.js
    │   │       ├── FeedbackResponses.js
    │   │       ├── AdminChat.js
    │   │       ├── DonationsList.js
    │   │       └── UsersList.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## ⚡ Quick Setup

### 1. Clone / Download the project

```bash
git clone <repo-url>
cd EmpowerHub
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your values (MongoDB URI, JWT secret, Cloudinary, Gmail)
npm install
npm run dev
```

### 3. Frontend Setup

```bash
cd ../frontend
cp .env.example .env
# Edit .env if needed (defaults to http://localhost:5000)
npm install
npm start
```

### 4. Seed an Admin Account

Run this in MongoDB shell or Compass after starting the backend:

```js
// In MongoDB shell
db.users.updateOne(
  { email: "admin@empowerhub.ng" },
  { $set: { role: "admin" } }
)
```

Or register normally, then promote via MongoDB.

---

## 🔐 Environment Variables

### Backend `.env`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/empowerhub
JWT_SECRET=your_super_secret_key

CLIENT_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=EmpowerHub <noreply@empowerhub.ng>
```

### Frontend `.env`

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

## 🚀 Features Checklist

- [x] JWT Authentication (Register / Login / Role-based)
- [x] Programs CRUD (Admin) + Browse & Filter (Users)
- [x] Applications system with status tracking
- [x] Real-time Chat via Socket.io (User ↔ Admin)
- [x] File Upload (CV/Documents) via Multer + Cloudinary
- [x] Email Notifications on Approve/Reject (Nodemailer)
- [x] Notification Center with unread count
- [x] Global Announcement Banner (all pages)
- [x] Feedback / Response system with admin replies
- [x] Donation system with admin dashboard
- [x] Admin Analytics Dashboard (approval rate, by-category)
- [x] Program Category Filters (ICT, Agriculture, Skills, Jobs)
- [x] Deadline Countdown Timer (live, per-second)
- [x] Role-based Access Control (frontend + backend)
- [x] Responsive UI (mobile + desktop)
- [x] Nigerian states selector in registration

---

## 📧 Gmail App Password Setup

1. Enable 2-Factor Authentication on your Google account
2. Go to Google Account → Security → App Passwords
3. Generate a password for "Mail"
4. Use that password as `EMAIL_PASS` in `.env`

---

## 🌐 Production Deployment

**Backend:** Deploy to Railway, Render, or Heroku  
**Frontend:** Deploy to Vercel or Netlify  
**Database:** Use MongoDB Atlas (free tier available)  
**Files:** Cloudinary handles all file storage

Update `CLIENT_URL` and `REACT_APP_*` env vars accordingly.

---

## 📞 Support

For questions or issues, contact: **info@empowerhub.gov.ng**

---

*Built with ❤️ for Nigerian Youth Empowerment*
