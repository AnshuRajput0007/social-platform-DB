# 💬 Social Platform Database + Backend API

## 📌 Overview
This project demonstrates the **database design and backend implementation** of a simple social media platform.

It allows users to:
- Register & login securely
- Create posts
- Like posts
- Comment on posts

The project focuses on **database schema design, relationships, and real-world backend integration**.

---

## 🧱 Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** PostgreSQL  
- **Authentication:** JWT  
- **Security:** bcrypt  
- **Tools:** VS Code, Postman / Thunder Client  

---

## 📂 Project Structure


social-platform-db/
│
├── database-design/
│ ├── schema/
│ │ └── schema.sql
│ │
│ ├── queries/
│ │ └── queries.sql
│ │
│ ├── diagrams/
│ │ └── er-diagram.png
│ │
│ └── docs/
│ └── design.md
│
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ ├── db/
│ ├── server.js
│ ├── package.json
│ └── .env.example
│
└── README.md


---

## 🗄️ Database Design

### Tables Included:
- **Users**
- **Posts**
- **Likes**
- **Comments**

### Key Features:
- Normalized schema
- Foreign key constraints
- Cascade delete
- Unique constraints (no duplicate likes)
- Indexed queries for performance

---

## 🔗 Relationships

- One User → Many Posts  
- One Post → Many Comments  
- Many Users ↔ Many Posts (Likes)  

---

## ⚙️ Setup Instructions

---

### 1️⃣ Clone Repository


git clone <your-repo-link>
cd social-platform-db/backend


---

### 2️⃣ Install Dependencies


npm install


---

### 3️⃣ Setup Environment Variables

Create `.env` file:


PORT=5000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=social_platform
DB_PASSWORD=your_password
DB_PORT=5432

JWT_SECRET=your_secret_key


---

### 4️⃣ Setup Database

Create database:


CREATE DATABASE social_platform;


Run schema:


database-design/schema/schema.sql


---

### 5️⃣ Run Backend


npm run dev


Server runs on:

http://localhost:5000


---

## 🔐 API Endpoints

---

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

---

### Posts

- `POST /api/posts` (Protected)
- `GET /api/posts`
- `POST /api/posts/like/:id` (Protected)

---

### Comments

- `POST /api/comments/:postId` (Protected)
- `GET /api/comments/:postId`

---

## 🧪 Sample Request

### Register User


POST /api/auth/register


```json
{
  "username": "anshu",
  "email": "anshu@gmail.com",
  "password": "123456"
}
🔑 Authentication
Uses JWT tokens
Send token in headers:
Authorization: <your_token>
📊 ER Diagram

Located in:

/database-design/diagrams/er-diagram.png
🚀 Features Implemented
User authentication (JWT)
Post creation
Like system (no duplicates)
Comment system
Relational database design
🧠 Key Highlights
Focus on database schema correctness
Clean modular backend structure
Proper error handling
Scalable design approach
🔒 Security
Password hashing using bcrypt
JWT-based authentication
Environment variables for sensitive data
📸 Screenshots (Add Here)
Server running
API responses
Database tables
👨‍💻 Author

Anshu Rajput
B.Tech CSE

🎯 Final Note

This project demonstrates how a well-designed database schema can be extended into a real-world backend system, ensuring scalability, consistency, and performance.