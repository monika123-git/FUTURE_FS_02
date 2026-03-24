# 🚀 LeadFlow — Mini CRM

A modern, full-stack Client Lead Management System built with React, Node.js, Express, and MongoDB.

![Stack](https://img.shields.io/badge/React-18-blue) ![Stack](https://img.shields.io/badge/Node.js-Express-green) ![Stack](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen) ![Stack](https://img.shields.io/badge/Auth-JWT-orange)

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure admin login with token-based sessions
- 👥 **Lead Management** — Add, edit, delete, search & filter leads
- 📊 **Analytics Dashboard** — Total, New, Contacted, Converted counts + conversion rate
- 📝 **Notes & Follow-ups** — Per-lead notes with timestamps
- 🔄 **Status Updates** — Inline dropdown to update lead status (New / Contacted / Converted)
- 🔍 **Search & Filter** — Live search + status filter with pagination
- 📥 **CSV Export** — Download all leads as a CSV file
- 🌙 **Dark/Light Mode** — Toggle with persistence
- 🔔 **Toast Notifications** — Feedback on all actions
- 📱 **Responsive** — Mobile-friendly sidebar + table

---

## 🏗️ Project Structure

```
leadflow-crm/
├── server/                 # Node.js + Express backend
│   ├── models/
│   │   ├── User.js         # User schema (bcrypt hashed password)
│   │   └── Lead.js         # Lead schema with notes array
│   ├── routes/
│   │   ├── auth.js         # POST /api/auth/login, GET /api/auth/me
│   │   └── leads.js        # CRUD + notes + CSV export
│   ├── middleware/
│   │   └── auth.js         # JWT middleware
│   ├── index.js            # Express app entry point
│   ├── seed.js             # Seed admin user + sample leads
│   └── .env                # Environment variables
│
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html      # Tailwind CDN + Google Fonts
│   └── src/
│       ├── context/
│       │   ├── AuthContext.js
│       │   └── ThemeContext.js
│       ├── hooks/
│       │   └── useLeads.js # All lead API logic
│       ├── utils/
│       │   └── api.js      # Axios instance with interceptors
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Sidebar.js
│       │   │   └── Navbar.js
│       │   ├── dashboard/
│       │   │   └── AnalyticsCards.js
│       │   └── leads/
│       │       ├── LeadsTable.js   # Table + EditModal + DeleteConfirm
│       │       ├── AddLeadModal.js
│       │       ├── NotesModal.js
│       │       ├── StatusBadge.js
│       │       └── Pagination.js
│       ├── pages/
│       │   ├── LoginPage.js
│       │   └── DashboardPage.js
│       └── App.js
│
├── package.json            # Root scripts (concurrently)
└── README.md
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ ([nodejs.org](https://nodejs.org))
- **MongoDB** running locally **OR** a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string
- **npm** v9+

---

## 🚀 Quick Start

### 1. Clone / unzip the project

```bash
cd leadflow-crm
```

### 2. Install all dependencies

```bash
npm install          # installs concurrently at root
npm run install:all  # installs server + client dependencies
```

### 3. Configure environment variables

**Server** — edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/minicrm
JWT_SECRET=change_this_to_a_long_random_string
NODE_ENV=development
```

For MongoDB Atlas, replace MONGODB_URI with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/minicrm
```

**Client** — edit `client/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Seed the database

```bash
npm run seed
```
This creates:
- **Admin user**: `admin` / `admin123`
- **8 sample leads** with various statuses

### 5. Start the development servers

```bash
npm run dev
```
This starts both:
- Backend at **http://localhost:5000**
- Frontend at **http://localhost:3000**

Or run them separately:
```bash
npm run server   # backend only
npm run client   # frontend only
```

---

## 🔌 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | ❌ | Login with username + password |
| GET | `/api/auth/me` | ✅ | Get current user |
| GET | `/api/leads` | ✅ | Get leads (pagination, search, status filter) |
| POST | `/api/leads` | ✅ | Create new lead |
| PUT | `/api/leads/:id` | ✅ | Update lead |
| DELETE | `/api/leads/:id` | ✅ | Delete lead |
| POST | `/api/leads/:id/notes` | ✅ | Add note to lead |
| GET | `/api/leads/export/csv` | ✅ | Export all leads as CSV |

### Query parameters for GET /api/leads:
- `page` (default: 1)
- `limit` (default: 10)
- `search` — searches name, email, phone
- `status` — `New` | `Contacted` | `Converted`

---

## 🌐 Deployment

### Frontend → Vercel

```bash
cd client
npm run build
# Deploy the `build/` folder to Vercel
# Set env variable: REACT_APP_API_URL=https://your-backend.onrender.com/api
```

Or connect your GitHub repo to Vercel and set:
- **Root directory**: `client`
- **Build command**: `npm run build`
- **Output directory**: `build`
- **Env var**: `REACT_APP_API_URL=https://your-api-url.com/api`

### Backend → Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your repo, set:
   - **Root directory**: `server`
   - **Build command**: `npm install`
   - **Start command**: `npm start`
3. Add environment variables:
   - `MONGODB_URI` — your Atlas connection string
   - `JWT_SECRET` — a secure random string
   - `NODE_ENV=production`
   - `CLIENT_URL` — your Vercel frontend URL

---

## 🗄️ Database Schema

### User
```js
{
  username: String (unique, lowercase),
  password: String (bcrypt hashed),
  name: String,
  createdAt, updatedAt
}
```

### Lead
```js
{
  name: String,
  email: String (unique),
  phone: String,
  source: Enum ['Website','Referral','Social Media','Cold Call','Email Campaign','Event','Other'],
  status: Enum ['New','Contacted','Converted'],
  notes: [{ text: String, createdAt: Date }],
  createdAt, updatedAt
}
```

---

## 🔧 Customization

- **Add more sources**: Edit `source` enum in `server/models/Lead.js` and `SOURCES` array in `client/src/components/leads/AddLeadModal.js`
- **Change items per page**: Edit `limit` default in `server/routes/leads.js`
- **Add more admin users**: Extend `seed.js` or build a user management page
- **Add more analytics**: Extend the `GET /api/leads` response analytics object

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS (CDN), React Hot Toast |
| State | React Context + Custom Hooks |
| HTTP | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Dates | date-fns |

---

## 🧑‍💻 Default Login

```
Username: admin
Password: admin123
```

> ⚠️ Change these credentials before deploying to production!
