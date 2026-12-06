# 🔗 URL Shortener

A full-stack URL Shortener application that converts long URLs into short, shareable links. Built using React, Node.js, Express.js, and MongoDB.

## 🚀 Features

- Shorten long URLs into compact short links.
- Generate unique short codes.
- Redirect users to the original URL using short codes.
- Store URL records in MongoDB.
- View generated short URLs.
- Copy shortened URLs for easy sharing.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## 📁 Project Structure

```text
URL-Shortener/
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── package.json
│   └── .env
│
└── README.md
```

*Adjust the structure above to match your actual folders.*

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd URL-Shortener
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |

Never commit your `.env` file or expose database credentials.

## 📌 Future Improvements

- User authentication.
- Custom short URLs.
- URL analytics and click tracking.
- QR code generation.
- User-specific URL management.

## 👨‍💻 Author

**Paras Jain**

B.Tech Computer Science & Engineering

---

⭐ If you find this project useful, consider giving it a star!