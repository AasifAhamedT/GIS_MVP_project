# CivicGIS

**CivicGIS** is a full-stack GIS MVP for reporting and visualizing urban council complaints. Residents can select a location on an interactive map, submit complaint details, and view all reported complaints on a shared map dashboard.

The project currently provides a React and Vite frontend, an Express REST API, and a MySQL database. The interactive maps use Leaflet and OpenStreetMap tiles.

## Features

- Submit complaints with a title, description, and category
- Select the complaint location directly on a Leaflet map
- View submitted complaints as markers on a map dashboard
- Open complaint details through map popups
- Store complaints and geographic coordinates in MySQL
- Navigate between the complaint form and dashboard

## Technology Stack

### Frontend

- React 19
- Vite
- React Router
- Leaflet and React Leaflet
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express 5
- MySQL2
- dotenv
- CORS

### Database

- MySQL

## Complaint Categories

- Garbage
- Road Damage
- Street Light
- Water Leakage
- Drainage

## Project Structure

```text
GIS_MVP_project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js and npm
- A running MySQL server
- Internet access for OpenStreetMap map tiles

## Database Setup

Create a MySQL database and `complaints` table:

```sql
CREATE DATABASE civicgis;

USE civicgis;

CREATE TABLE complaints (
    complaint_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Backend Setup

1. Open a terminal in the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in `backend/`:

   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=civicgis
   ```

4. Start the API:

   ```bash
   npm run dev
   ```

   The backend runs at `http://localhost:5000` by default.

   `npm start` can be used to run the server without nodemon.

## Frontend Setup

1. Open a new terminal in the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

4. Open the local URL displayed by Vite, usually `http://localhost:5173`.

The frontend is currently configured to call the API at `http://localhost:5000/api/complaints`.

## Using the Application

1. Open the **Submit Complaint** page.
2. Enter a complaint title and description.
3. Choose a category.
4. Click a location on the map.
5. Submit the complaint.
6. Open **Complaints Map Dashboard** to view the stored complaints on the map.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Backend health/message response |
| `POST` | `/api/complaints` | Create a complaint |
| `GET` | `/api/complaints` | Get all complaints |

### Create Complaint Request

```http
POST /api/complaints
Content-Type: application/json
```

```json
{
  "title": "Damaged road",
  "description": "Large pothole near the main entrance",
  "category": "Road Damage",
  "latitude": 6.9271,
  "longitude": 79.8612
}
```

### Create Complaint Response

```json
{
  "message": "Complaint created successfully",
  "complaintId": 1
}
```

## Available Frontend Scripts

Run these commands from `frontend/`:

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Troubleshooting

- **MySQL connection failure:** Confirm that MySQL is running and that `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `backend/.env` are correct.
- **Complaints do not load:** Make sure the backend is running on port `5000` and that the database table exists.
- **CORS or API connection errors:** Confirm the frontend API URL in `frontend/src/services/complaintApi.js` matches the backend address.
- **Map tiles do not appear:** Verify that the browser has internet access and is not blocking OpenStreetMap tile requests.
