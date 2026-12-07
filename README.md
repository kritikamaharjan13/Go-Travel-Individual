# Go Travel Nepal — Admin Dashboard & Role-Based Auth Portfolio

A focused portfolio repository extracted from the **Go Travel Nepal** group capstone project. This repository highlights the **Admin Dashboard (full CRUD & analytics)**, **role-based Login**, and the **User Dashboard landing page**, integrated with the FastAPI + PostgreSQL backend.

---

## Contributions Breakdown

### Individual Contributions (Kritika Maharjan)
- **Complete Admin Dashboard & Navigation:** Built the admin layout shell (`AdminDashboard.jsx`), protected `/admin/*` routing (`AdminProtectedRoute`), and sidebar navigation.
- **Admin Analytics & Overview (`AdminDashboardSection.jsx`):** Implemented real-time summary statistics (users, destinations, hotels, generated itineraries), Recharts visualizations (destinations per district bar chart and travel category pie chart), recent contact messages feed, and admin activity log feed.
- **Full Admin CRUD Modules:**
  - **Users (`ManageUsers.jsx`):** List, search, paginate, create users with validation, update account status (`Active` / `Inactive` / `Locked`), and delete users.
  - **Destinations (`ManageDestinations.jsx`):** List, search, paginate, view full details, add, edit, and delete destinations.
  - **Hotels (`ManageHotels.jsx`):** List, search, paginate, view full details, add, edit, and delete hotels.
  - **Generated Itineraries (`ManageGeneratedItineraries.jsx`):** List, search, paginate, inspect day-by-day itinerary details, export/download as JSON, and delete generated itineraries.
  - **Contact Messages (`ContactMessages.jsx`):** List, search, paginate, view full messages (automatically marking `Unread` to `Read`), and delete messages.
- **Admin Backend API & Security Integration:** Built `/api/admin/*` endpoints (`backend/app/routers/admin.py`), admin CRUD modules (`admin_crud.py`, `admin_activity_crud.py`, `destination_crud.py`, `hotel_crud.py`, `generated_itinerary_crud.py`), Pydantic schemas (`admin_schema.py`, `destination_schema.py`, `hotel_schema.py`), admin login & JWT authorization middleware (`admin_auth.py`, `admin_authorize.py`), and admin login integration in `auth.py` and `Login.jsx`.

### Collaborative / Team Contributions
- **Shared Backend & Database Foundation:** The FastAPI application structure, PostgreSQL/Supabase database schema (`users`, `itinerary_places`, `hotels`, `generated_itineraries`, `User_Preferences`, `contact_messages`, `admin_activity_logs`), rate limiting (`limiter.py`), and core user authentication/JWT infrastructure (`auth.py`, `jwt_handler.py`, `password.py`, `user_crud.py`) were developed collaboratively by the capstone team.
- **User Dashboard Landing Page (`Dashboard.jsx` & Components):**
  - Base dashboard layout, navigation bar, hero section, Bagmati Province interactive hover map (`MapSection.jsx`), travel categories (`TravelCategories.jsx`), and footer were developed collaboratively across the team.
  - **Weather Section (`WeatherSection.jsx`):** Implemented with OpenWeatherMap integration (Prashamsa Ghimire / team frontend).
  - **Recommended Itineraries (`RecommendedItineraries.jsx`, `RecommendedCard.jsx`, `recommendedItineraries.js`):** Developed by teammate **Prashamsa Ghimire** and adapted in this portfolio copy to show a summary preview modal instead of navigating to excluded detail pages.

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

### 1. Backend Setup
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
```

Create `backend/.env` from `backend/.env.example` and configure your PostgreSQL connection string, JWT secret, and admin credentials:
```bash
cp .env.example .env
```

Ensure the required PostgreSQL tables exist (`users`, `itinerary_places`, `hotels`, `generated_itineraries`, `"User_Preferences"`, `contact_messages`, `admin_activity_logs`), then start the API server:
```bash
uvicorn app.main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```

Create `frontend/.env` from `frontend/.env.example` and provide your backend URL and OpenWeatherMap API key (for the weather widget on `/dashboard`):
```bash
cp .env.example .env
```

Start the Vite dev server:
```bash
npm run dev
```

Or run both concurrently from the repository root after installing root dev dependencies (`npm install`):
```bash
npm run dev
```
