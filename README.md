# Restaurant Website

A restaurant landing website built with a React frontend and an Express/MongoDB backend. The frontend presents the restaurant, menu, team, and reservation experience. The backend currently exposes a reservation submission endpoint and stores reservation records in MongoDB.

## Frontend

The React application is built with Vite and includes reusable sections and pages:

- Home and hero section
- Restaurant/about information
- Menu presentation
- Restaurant qualities and team sections
- Reservation form
- Success and not-found pages
- Navigation and footer

The client uses Axios for API requests, React Router for page navigation, React Hot Toast for notifications, and React Scroll for in-page navigation.

## Backend

The Express API connects to MongoDB through Mongoose. The implemented reservation route is:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/reservation/send` | Validate and create a table reservation |

The reservation payload requires `firstName`, `lastName`, `email`, `phone`, `date`, and `time`. The Mongoose schema validates names, email format, and a 10-character phone field. Successful submissions return a confirmation response.

This README documents the reservation API present in the backend; it does not claim that a menu ordering or cart API is implemented.

## Tech stack

**Frontend**
- React 19
- Vite
- React Router
- Axios
- React Hot Toast
- React Icons
- React Scroll

**Backend**
- Node.js
- Express 5
- MongoDB and Mongoose
- CORS
- dotenv
- validator

## Project structure

```text
.
├── frontend/
│   ├── src/
│   │   ├── components/     # Hero, About, Menu, Team, Reservation, etc.
│   │   ├── pages/          # Home, Success, NotFound
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── backend/
    ├── config/             # Environment configuration
    ├── controller/         # Reservation handler
    ├── database/           # MongoDB connection
    ├── models/             # Reservation schema
    ├── routes/             # Reservation API route
    ├── app.js
    └── package.json
```

## Requirements

- Node.js and npm
- MongoDB connection string

## Run locally

### Backend

Create `backend/config/config.env` with the variables used by the backend configuration, including the database connection and frontend origin.

```bash
cd backend
npm install
npm run dev
``

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
``

Use the Vite development URL printed in the terminal. Ensure the frontend API configuration points to the backend server.

## Security

Keep MongoDB credentials and environment-specific URLs out of source control. Validate reservation inputs and configure CORS for the intended frontend origin.

## Author

**Sachin Kumar** · [GitHub](https://github.com/furrysachin) · [LinkedIn](https://www.linkedin.com/in/sachin-kumar-3476aa24a/)
