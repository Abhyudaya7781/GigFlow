# 🚀 GigFlow - Full Stack Freelance Marketplace

A complete freelance marketplace platform where clients post gigs and freelancers bid on them with real-time notifications and transactional integrity.

## ✨ Features

### Core Features
- ✅ **Secure JWT Authentication** with HttpOnly Cookies
- ✅ **Role-fluid System** - Any user can be both client and freelancer
- ✅ **Gig Management** - Full CRUD operations
- ✅ **Search & Filter** - Find gigs by title/description
- ✅ **Bidding System** - Freelancers submit proposals
- ✅ **Hiring Logic** - Atomic operations for hiring

## 🛠️ Tech Stack

### Frontend
- **React.js** (Vite)
- **Tailwind CSS** (Custom non-generic purple/pink gradient theme)
- **Context API** for state management
- **Socket.IO Client** for real-time updates
- **Lucide React** for icons

### Backend
- **Node.js** & **Express.js**
- **MongoDB** with **Mongoose**
- **JWT** for authentication
- **Socket.IO** for real-time features
- **bcryptjs** for password hashing

## 📁 Project Structure

```
gigflow/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Gig.js
│   │   └── Bid.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── gigs.js
│   │   └── bids.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Abhyudaya7781/GigFlow
cd gigflow
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gigflow
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
EOF

# Start MongoDB (if running locally)
# mongod

# Run the backend server
npm run dev
```

Backend will run on **http://localhost:5000**

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on **http://localhost:5173**



## 📚 Additional Resources

- [MongoDB Transactions](https://docs.mongodb.com/manual/core/transactions/)
- [Socket.IO Documentation](https://socket.io/docs/v4/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [React Context API](https://react.dev/reference/react/useContext)



## 👨‍💻 Author

**Your Name**
- Email: abhyudayatiwari7777@example.com
- GitHub: [@Abhyudaya7781](https://github.com/Abhyudaya7781)




Made with 💜 by [Abhyudaya Tiwari]
