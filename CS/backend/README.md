# Event Booking API

A REST API for venues, events, users and bookings with JWT Login.

## How to run it

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env`

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
```

### 3. Seed the database

```bash
npm run seed
```

### 4. Start the server

```bash
npm start
```

The API runs at `http://localhost:3000`.

## Sample accounts

| Name         | Email               | Password      | Role  |
| ------------ | ------------------- | ------------- | ----- |
| Admin        | `admin@example.com` | `admin123`    | admin |
| Aisha Rahman | `aisha@example.com` | `password123` | user  |
| Ben Tan      | `ben@example.com`   | `password123` | user  |

## Routes



| Method | Route            | Who can use it   |
| ------ | ---------------- | ---------------- |
| POST   | `/user/register` | Public           |
| POST   | `/user/login`    | Public           |
| GET    | `/user/me`       | Logged in        |
| GET    | `/venues`        | Public           |
| GET    | `/venues/:id`    | Public           | 
| POST   | `/venues`        | Admin            | 
| PUT    | `/venues/:id`    | Admin            | 
| DELETE | `/venues/:id`    | Admin            | 
| GET    | `/events`        | Public           | 
| GET    | `/events/:id`    | Public           |
| PUT    | `/events/:id`    | Admin            | 
| POST   | `/events`        | Admin            |
| DELETE | `/events/:id`    | Admin            | 
| GET    | `/booking`       | Logged in        |
| GET    | `/booking/:id`   | Owner or admin   |
| POST   | `/booking`       | Logged in        |
| PUT    | `/booking/:id`   | Owner only       | 
| DELETE | `/booking/:id`   | Owner or admin   |
