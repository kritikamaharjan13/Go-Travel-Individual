# Go Travel Nepal-User, Admin Dashboard & Role-Based Auth

A focused portfolio repository extracted from the **Go Travel Nepal** group capstone project. This repository highlights the **Admin Dashboard (full CRUD & analytics)**, **role-based Login**, and the **User Dashboard landing page**.

---

- **User Dashboard Landing Page (`Dashboard.jsx` & Components):**
  - Base dashboard layout, navigation bar, hero section, Bagmati Province interactive hover map (`MapSection.jsx`), travel categories (`TravelCategories.jsx`), and footer were developed collaboratively across the team.
  - **Weather Section (`WeatherSection.jsx`):** Implemented with OpenWeatherMap integration (Prashamsa Ghimire / team frontend).
  - **Recommended Itineraries (`RecommendedItineraries.jsx`, `RecommendedCard.jsx`, `recommendedItineraries.js`):** Developed by teammate **Prashamsa Ghimire** and adapted in this portfolio copy to show a summary preview modal instead of navigating to excluded detail pages.

- **Complete Admin Dashboard & Navigation:** Built the admin layout shell (`AdminDashboard.jsx`), protected `/admin/*` routing (`AdminProtectedRoute`), and sidebar navigation.
- **Admin Analytics & Overview (`AdminDashboardSection.jsx`):** Implemented real-time summary statistics (users, destinations, hotels, generated itineraries), Recharts visualizations (destinations per district bar chart and travel category pie chart), recent contact messages feed, and admin activity log feed.
- **Full Admin CRUD Modules:**
  - **Users (`ManageUsers.jsx`):** List, search, paginate, create users with validation, update account status (`Active` / `Inactive` / `Locked`), and delete users.
  - **Destinations (`ManageDestinations.jsx`):** List, search, paginate, view full details, add, edit, and delete destinations.
  - **Hotels (`ManageHotels.jsx`):** List, search, paginate, view full details, add, edit, and delete hotels.
  - **Generated Itineraries (`ManageGeneratedItineraries.jsx`):** List, search, paginate, inspect day-by-day itinerary details, export/download as JSON, and delete generated itineraries.
  - **Contact Messages (`ContactMessages.jsx`):** List, search, paginate, view full messages (automatically marking `Unread` to `Read`), and delete messages.
- **Admin Backend API & Security Integration:** Built `/api/admin/*` endpoints (`backend/app/routers/admin.py`), admin CRUD modules (`admin_crud.py`, `admin_activity_crud.py`, `destination_crud.py`, `hotel_crud.py`, `generated_itinerary_crud.py`), Pydantic schemas (`admin_schema.py`, `destination_schema.py`, `hotel_schema.py`), admin login & JWT authorization middleware (`admin_auth.py`, `admin_authorize.py`), and admin login integration in `auth.py` and `Login.jsx`.

---

## Scope of This Portfolio Copy

### Included
- **Login Page (`/login`, `/`):** Email/password login with role-based JWT authentication and automatic redirection (`/admin` for administrators, `/dashboard` for standard users).
- **Admin Dashboard (`/admin/*`):** Overview analytics + Users, Destinations, Hotels, Generated Itineraries, and Contact Messages management.
- **User Dashboard Landing Page (`/dashboard`):** Hero, live weather lookup, Bagmati Province map preview, travel categories, and curated recommended itinerary previews.

### Excluded from the Original Capstone
- User registration, email OTP verification, and forgot/reset password flows.
- Trip planning, dynamic itinerary generation engine, OSRM routing, Leaflet maps, transport, profile management, about, and contact submission pages.
- Weather ETL scripts and recommendation engine test suites.

---

## Tech Stack

- **Frontend:** React 19, Vite, React Router DOM, Axios, Recharts, SweetAlert2, Font Awesome
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL (psycopg2), Python-JOSE (JWT), Bcrypt, SlowAPI, Pydantic

---

## Local Setup

### Prerequisites
- Node.js and npm
- Python
- PostgreSQL

### 1. Backend Setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```bash
# Windows PowerShell
.\.venv\Scripts\Activate.ps1

# macOS/Linux
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure your database connection and required environment variables.

Start the backend:

```bash
uvicorn app.main:app --reload
```

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file and configure the required environment variables.

Start the frontend:

```bash
npm run dev
```

### 3. Access the Application
