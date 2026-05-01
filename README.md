<div align="center">

# ⚙️ PassionLoop — Server

### *The backbone of PassionLoop's hobby group platform*

[![Live API](https://img.shields.io/badge/🚀_Live_API-Vercel-black?style=for-the-badge)](https://passion-loop-server.vercel.app/)
[![Server Repo](https://img.shields.io/badge/📁_Server_Repo-GitHub-blue?style=for-the-badge&logo=github)](https://github.com/mehedipolash/PASSIONLOOP-SERVER)
[![Client Repo](https://img.shields.io/badge/🌐_Client_Repo-GitHub-4CAF50?style=for-the-badge&logo=github)](https://github.com/mehedipolash/PASSIONLOOP-CLIENT)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 📌 About

This is the **REST API server** for [PassionLoop](https://passionloop-b71a5.web.app/) — a hobby group organizer platform. Built with **Node.js**, **Express.js**, and **MongoDB Atlas**, it handles all data operations including groups, users, and group joins.

---

## 🌐 Live API

```
https://passion-loop-server.vercel.app/
```

Test it:
```
https://passion-loop-server.vercel.app/groups
```

---

## 🔗 API Endpoints

### 👥 Groups

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/groups` | Get all groups |
| `GET` | `/groups?email=user@email.com` | Get groups by creator email |
| `GET` | `/groups/:id` | Get a single group by ID |
| `POST` | `/groups` | Create a new group |
| `PUT` | `/groups/:id` | Update a group by ID |
| `DELETE` | `/groups/:id` | Delete a group by ID |

### 🤝 Joins

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/joins` | Join a group (prevents duplicate joins) |

### 🙋 Users

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | Get all users |
| `POST` | `/users` | Create user or update `lastSignInTime` (upsert) |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB Atlas | Cloud database |
| MongoDB Node Driver | Database connection |
| CORS | Cross-origin resource sharing |
| dotenv | Environment variable management |
| Vercel | Deployment & hosting |

---

## 📁 Project Structure

```
PASSIONLOOP-SERVER/
├── server.js          # Main Express server + all API routes
├── vercel.json        # Vercel deployment configuration
├── package.json       # Dependencies
├── .env               # Environment variables (not committed)
└── .gitignore         # Ignores node_modules and .env
```

---

## 🚀 Run Locally

### 1. Clone the repo

```bash
git clone https://github.com/mehedipolash/PASSIONLOOP-SERVER.git
cd PASSIONLOOP-SERVER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
DB_USER=your_mongodb_username
DB_PASSWORD=your_mongodb_password
PORT=3000
```

### 4. Start the server

```bash
node server.js
```

Server runs at `http://localhost:3000`

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `DB_USER` | MongoDB Atlas username |
| `DB_PASSWORD` | MongoDB Atlas password |
| `PORT` | Server port (default: 3000) |

> ⚠️ Never commit your `.env` file. Make sure it's listed in `.gitignore`.

---

## ☁️ Deployment (Vercel)

### `vercel.json`

```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js",
      "methods": ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]
    }
  ]
}
```

### Deploy commands

```bash
# First deploy
vercel

# Redeploy after changes
vercel --prod
```

### Vercel Environment Variables

Set these in **Vercel Dashboard → Project → Settings → Environment Variables**:

| Key | Value |
|---|---|
| `DB_USER` | your MongoDB username |
| `DB_PASSWORD` | your MongoDB password |

---

## 🗄️ Database Collections

| Collection | Description |
|---|---|
| `groups` | All hobby groups created by users |
| `users` | Registered users (email, name, photo, timestamps) |
| `joins` | Records of users joining groups (prevents duplicates) |

---

## 📦 Dependencies

```bash
npm install express cors dotenv mongodb
```

| Package | Purpose |
|---|---|
| `express` | Web server framework |
| `cors` | Allow cross-origin requests from client |
| `dotenv` | Load `.env` variables securely |
| `mongodb` | Official MongoDB driver for Node.js |

---

## 🔒 Notable Implementation Details

- **Upsert on `/users` POST** — checks if user exists by email; inserts if new, updates `lastSignInTime` if returning
- **Duplicate join prevention** — `/joins` POST checks `groupId + userEmail` combo before inserting
- **ObjectId error handling** — all routes using `ObjectId` are wrapped in `try/catch` to handle invalid IDs gracefully
- **Email filter on `/groups`** — supports `?email=` query param to return only a specific user's groups (used by My Groups page)

---

<div align="center">

**Made with ❤️ by [Mehedi Polash](https://github.com/mehedipolash/)**

*Part of PassionLoop — Assignment 10, Category: Papaya*

</div>
