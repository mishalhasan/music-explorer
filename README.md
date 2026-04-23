# 🎵 Music Explorer API

A RESTful backend API that allows users to search for music using a third-party API and save their favorite tracks to a PostgreSQL database hosted on Supabase using Sequelize.

---

## 🚀 Features

* Search music tracks via external API
* Save favorite tracks to Supabase PostgreSQL
* Retrieve all saved favorites
* Delete favorites
* Cloud database via Supabase
* Connection via Supabase PostgreSQL Pooler (PgBouncer)

---

## 🛠️ Tech Stack

* Node.js
* Express
* Sequelize
* PostgreSQL (Supabase)
* dotenv
* CORS

---

## ⚙️ Environment Variables

Create a `.env` file:

```env
PORT=3000

DATABASE_URL=postgresql://postgres.[project-ref]:[YOUR-PASSWORD]@aws-1-eu-central-1.pooler.supabase.com:6543/postgres
```

---

## 🗄️ Database Connection (Supabase Pooler)

This project uses Supabase’s **PostgreSQL connection pooler (PgBouncer)** instead of direct database connections.

### Why Pooler is Used

Supabase does not recommend unlimited direct connections. The pooler:

* Prevents `too many connections` errors
* Routes traffic through a managed connection layer
* Improves stability for API-based apps

---

### Working Connection Format

```txt
postgresql://postgres.[project-ref]:[YOUR-PASSWORD]@aws-1-eu-central-1.pooler.supabase.com:6543/postgres
```

> ⚠️ Important: This project uses the **region-specific pooler endpoint**. The correct endpoint must match your Supabase project region (e.g. `eu-central-1`).

---

### Sequelize Configuration

```js
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});
```

---

## 🔧 Troubleshooting Notes

If connection fails:

### 1. DNS / Connectivity issues

* Verify host resolves:

```bash
nslookup aws-1-eu-central-1.pooler.supabase.com
```

### 2. Port test

```bash
nc -vz aws-1-eu-central-1.pooler.supabase.com 6543
```

If successful, you should see:

```
succeeded!
```

### 3. Common fix

* Ensure correct **region pooler URL**
* Ensure port **6543** (not 5432)
* Ensure password is correct

---

## 📡 API Endpoints

#### Search Tracks

```
GET /api/search?q=beatles
```

#### Add Favorite

```
POST /api/favorites
```

#### Get Favorites

```
GET /api/favorites
```

#### Delete Favorite

```
DELETE /api/favorites/:id
```

---

## 🧱 Project Structure

```
├── config/
│   ├── database.js
│   └── music.js
├── models/
│   └── Favorite.js
├── routes/
│   ├── search.js
│   └── favorites.js
├── server.js
├── .env
```

---

## ⚠️ Key Notes

* Uses Supabase **PgBouncer pooler (not direct DB connection)**
* Region-specific endpoint required (`eu-central-1`)
* Sequelize runs in a stateless API pattern
* `trackId` is unique to prevent duplicates

---

## 👨‍💻 Author

Your Name
GitHub: https://github.com/mishalhasan
