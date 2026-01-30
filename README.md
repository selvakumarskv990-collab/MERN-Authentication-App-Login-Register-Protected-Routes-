# 🔐 MERN Authentication App (Login • Register • Protected Routes)

## A full-stack MERN authentication application implementing JWT-based login & registration with protected routes.
Built to understand real-world authentication flow using React, Node.js, Express, MongoDB.

 ## 🚀 Features

User Registration

User Login with JWT Authentication

Logout functionality

Secure API access

 ## 🛠 Tech Stack
 ##  Frontend

React

React Router DOM

Axios

JavaScript (ES6+)

 ## Backend

Node.js

Express.js

MongoDB

Mongoose

JSON Web Token (JWT)

dotenv

CORS



 ## 🔐 Authentication Flow

User registers with email & password

Password is securely stored in MongoDB

On login, backend generates a JWT token

Token is stored in browser localStorage

Token is sent in API headers as:

Protected routes verify JWT before allowing access

 ## ▶️ How to Run Locally
1️⃣ Clone the repository  <br>
git clone https://github.com/your-username/mern-auth-app.git  <br>

 ## 2️⃣ Backend Setup
cd server
npm install


 ## Create a .env file:

PORT=3000 <br>
MONGO_URI=your_mongodb_connection_string <br>
JWT_SECRET=your_secret_key <br>


 ## Start backend server:

node server

 ## 3️⃣ Frontend Setup
cd client  <br>
npm install  <br>
npm run dev  <br>

 ## 🧠 Key Learnings

JWT authentication & authorization

Protected routes in React

Clean project structure

Real-world auth flow understanding
