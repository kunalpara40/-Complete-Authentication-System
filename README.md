# 🔐 Complete Authentication System

A secure and scalable authentication system built with **Node.js, Express, MongoDB** featuring **JWT Authentication, Refresh Tokens, OTP Email Verification, and Multi-device Session Management**.

---

## 🚀 Features

* ✅ User Registration with Email & Password
* ✅ OTP-based Email Verification
* ✅ Secure Login with JWT Authentication
* ✅ Refresh Token System (Persistent Sessions)
* ✅ Logout from Current Device
* ✅ Logout from All Devices 🔥
* ✅ Session Management with Database
* ✅ Password Hashing using SHA-256
* ✅ Protected Routes (Access Token आधारित)

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB + Mongoose
* **Authentication:** JWT (Access + Refresh Tokens)
* **Security:** Crypto (SHA-256 hashing)
* **Email Service:** Google Cloud / SMTP (OTP भेजने के लिए)

---

## 📁 Project Structure

```
src/
 ├── config/        # DB & App configuration
 ├── controllers/   # Auth logic
 ├── models/        # Mongoose models
 ├── routes/        # API routes
 ├── services/      # Email service
 ├── utils/         # OTP & helpers
 ├── app.js         # Express app
server.js           # Entry point
```

---

## 🔑 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint                  | Description           |
| ------ | ------------------------- | --------------------- |
| POST   | `/api/auth/register`      | Register new user     |
| POST   | `/api/auth/verify-email`  | Verify OTP            |
| POST   | `/api/auth/login`         | Login user            |
| GET    | `/api/auth/me`            | Get current user      |
| POST   | `/api/auth/refresh-token` | Refresh access token  |
| POST   | `/api/auth/logout`        | Logout current device |
| POST   | `/api/auth/logout-all`    | Logout all devices    |

---

## 🔒 Authentication Flow

1. User registers → OTP sent via email
2. User verifies OTP → Account activated
3. Login → Access Token + Refresh Token issued
4. Access Token → used for protected routes
5. Refresh Token → used to generate new access tokens
6. Sessions stored in DB → supports multi-device login

---

## ⚙️ Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

---

## ▶️ Run Locally

```bash
git clone https://github.com/your-username/Complete-Authentication-System.git
cd auth-system
npm install
npm run dev
```

---

## 🧠 Key Learnings

* Implemented secure authentication system 🔐
* Understood JWT & Refresh Token flow
* Learned session management & token rotation
* Integrated email-based OTP verification

---

## 🚀 Future Improvements

* 🔑 Use bcrypt instead of SHA-256
* 🛡️ Add rate limiting & brute-force protection
* 🌐 Add frontend (React)
* 📱 Social login (Google, GitHub)

---

## 👨‍💻 Author

**Kunal Paraskar**
📍 Pune, India
💻 Aspiring Full Stack Developer

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and share it 🚀