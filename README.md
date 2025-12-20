# 📝 Task Management App

A full-stack **Task Management Application** that helps users create, manage, and track their daily tasks efficiently.  
The app supports authentication, task CRUD operations, and a clean, responsive UI.

---

## 🚀 Features

- 🔐 User Authentication (Login / Register)
- ➕ Create new tasks
- ✏️ Edit existing tasks
- ❌ Delete tasks
- 📌 Mark tasks as completed / pending
- 📊 Task status tracking
- 📱 Responsive UI (mobile & desktop)
- 🔒 Secure APIs with JWT authentication

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS / CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Token)
- bcrypt.js

---

## 📂 Project Structure


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/task-management-app.git
cd task-management-app
 2️⃣ Backend Setup
cd server
npm install

Create a .env file in the server folder:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Run backend:
npm run dev

3️⃣ Frontend Setup
cd client
npm install
npm start
