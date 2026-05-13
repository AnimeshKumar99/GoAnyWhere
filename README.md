# GoAnywhere ✈️

A full-stack travel booking web app that lets users search flights, explore destinations, book trips, and track their journeys in real time.

## Tech Stack

| Layer    | Technologies |
|----------|-------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Zustand, React Query, Framer Motion, Leaflet |
| Backend  | Node.js, Express, TypeScript, Socket.IO |
| Database | MongoDB (Mongoose) |
| Auth     | JWT + bcrypt |
| Flights  | Amadeus API (sandbox) |

---

## Project Structure

```
go-anywhere-app/
├── backend/      # Express REST API + Socket.IO server
└── frontend/     # React + Vite SPA
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- (Optional) [Amadeus Developer account](https://developers.amadeus.com) for live flight data

---

## Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/goanywhere
JWT_SECRET=your_jwt_secret_here
PORT=3001

# Optional — Amadeus sandbox keys for live flight search
# AMADEUS_API_KEY=your_api_key_here
# AMADEUS_API_SECRET=your_api_secret_here
```

> Without Amadeus keys the app falls back to mock flight data automatically.

---

## Getting Started

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Run in development mode

Open **two terminals**:

```bash
# Terminal 1 — Backend (port 3001)
cd backend
npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend
npm run dev
```

The app will be available at **http://localhost:5173**.

### 3. Build for production

```bash
# Backend
cd backend
npm run build       # compiles TypeScript → dist/
npm start           # runs dist/index.js

# Frontend
cd frontend
npm run build       # outputs to dist/
npm run preview     # local preview of the production build
```

---

## API Reference

All endpoints are prefixed with `/api`. Protected routes require an `Authorization: Bearer <token>` header.

---

### Auth — `/api/auth`

> **Purpose:** Handles user identity — registration, login, and phone-based OTP login. On success every endpoint returns a signed JWT (7-day expiry) and a safe user object (no password hash).  
> **Used by:** `AuthPage.tsx` on sign-up / sign-in, `api.ts` global 401 interceptor.  
> **Security:** Passwords are hashed with `bcrypt` (10 rounds). JWTs are signed with `HS256`. Input is validated with `express-validator` before any business logic runs.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | ✗ | Registers a new user with name, email, phone (optional), and password. Returns `{ token, user }`. Rejects duplicate emails with 409. |
| POST | `/api/auth/login` | ✗ | Authenticates with email + password. Returns `{ token, user }`. If the email doesn't exist, responds with `{ redirect: 'signup' }` so the frontend can switch the auth form automatically. |
| POST | `/api/auth/send-otp` | ✗ | Generates a 6-digit OTP for the given phone number, stores it in an in-memory map with a 10-minute TTL, and (in production) sends it via SMS. MVP returns the OTP in the response for testing. |
| POST | `/api/auth/verify-otp` | ✗ | Validates the OTP. On success, looks up or auto-creates a user for that phone number and returns `{ token, user }`. This enables passwordless login. |

**When / Why:** Called the moment a user lands on `/auth`. The JWT is persisted in Zustand's `authStore` and attached to every subsequent API call via the `api.ts` Axios interceptor.

---

### Search — `/api/search`

> **Purpose:** The core search engine. Accepts an origin, destination, date, travel mode, and passenger count; returns a ranked list of transport options (train, bus, cab, flight, bike). Optionally enriches flight results with live prices from the Amadeus API.  
> **Used by:** `useSearch.ts` hook → `SearchBox.tsx`, `ResultsPage.tsx`, `ResultCard.tsx`.  
> **Key design decision:** Falls back gracefully to mock data when Amadeus keys are absent, so the app is fully functional without third-party credentials.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/search?from=&to=&date=&mode=&passengers=` | ✗ | Returns an array of transport options between two cities. Mode can be `all`, `train`, `bus`, `cab`, `flight`, or `bike`. Fares are calculated dynamically from real city distances. |
| GET | `/api/search/popular` | ✗ | Returns 8 hardcoded popular routes (e.g., Mumbai→Goa, Delhi→Shimla) with a tag and cheapest fare. Shown on `HomePage` and `ExplorePage` as quick-start suggestions. |
| GET | `/api/search/suggestions?q=` | ✗ | Auto-complete endpoint. Filters the city list by prefix match and returns up to 10 results. Called on every keystroke in `SearchBox` to populate the city dropdown. |

**When / Why:** Triggered when the user submits the search form. Results are cached by React Query (`staleTime: 5 min`) so navigating back to the results page doesn't re-fetch.

---

### Explore — `/api/explore`

> **Purpose:** Serves curated destination content — rich destination cards (gradient, icon, fare, tips, travel routes) and flash-sale deals. This is static/editorial content that powers the Explore section.  
> **Used by:** `useExplore.ts` → `ExplorePage.tsx`, `DestinationPage.tsx`, `DealsPage.tsx`.  
> **Cache strategy:** React Query caches destinations for 30 minutes and deals for 5 minutes (deals change more frequently).

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/explore/destinations` | ✗ | Returns the full list of destination objects. Each object includes `slug`, `name`, `state`, `icon`, `bgGradient`, `cheapestFare`, `rating`, `tags`, available `routes` (train/bus/cab), and local `tips`. |
| GET | `/api/explore/destinations/:slug` | ✗ | Returns a single destination by URL slug (e.g., `shimla`, `coorg`). Used by `DestinationPage` to render the full detail view when a card is clicked. |
| GET | `/api/explore/deals` | ✗ | Returns active flash-sale deals. The presence of deals controls whether the promotional banner is rendered on `ExplorePage`. |

**When / Why:** Called once on page mount. The 30-minute stale time prevents unnecessary re-fetches while the user browses between destination pages.

---

### Bookings — `/api/bookings`

> **Purpose:** CRUD operations on travel bookings. Every booking is owned by the authenticated user — the backend filters by `userId` on every query so users can never see each other's bookings.  
> **Used by:** `useBookings.ts` → `BookingPage.tsx`, `TripsPage.tsx`, `SuccessPage.tsx`.  
> **Auth:** All routes require a valid JWT (`requireAuth` middleware).

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/bookings` | ✓ | Returns all bookings belonging to the logged-in user. Displayed on the "My Trips" page as `TicketCard` components. |
| GET | `/api/bookings/:id` | ✓ | Returns a single booking by ID. Used when the user navigates to a specific trip detail or the tracking page. |
| POST | `/api/bookings` | ✓ | Creates a new booking. Required fields: `from`, `to`, `fromCode`, `toCode`, `date`, `mode`, `provider`, `amount`, `passengers`. Sets initial status to `pending`. Returns the created booking with a generated ID. |
| PATCH | `/api/bookings/:id/status` | ✓ | Updates the booking status to `confirmed`, `pending`, or `cancelled`. Called by the payment flow after a successful payment confirmation. |

**When / Why:** `POST /api/bookings` is called on `BookingPage` when the user taps "Confirm". `PATCH /:id/status` is called after payment is confirmed to flip the booking to `confirmed`.

---

### Payments — `/api/payments`

> **Purpose:** Simulates a two-step payment flow — intent creation followed by confirmation — matching the real-world pattern used by gateways like Razorpay and Stripe. In production, step one would call the gateway SDK and step two would verify the webhook signature.  
> **Used by:** `PaymentPage.tsx`, `bookingStore.ts`.  
> **Auth:** Both routes require a valid JWT.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/payments/create-intent` | ✓ | Accepts `bookingId` and `method` (`card`, `upi`, `wallet`, `netbanking`). Looks up the booking, generates a mock `intentId`, and returns `{ intentId, amount, currency, bookingId }`. This is where a real Razorpay `order_id` would be created. |
| POST | `/api/payments/confirm` | ✓ | Accepts `intentId` and `bookingId`. Verifies ownership, marks the booking as `confirmed` in the database, and returns the updated booking. Frontend redirects to `/success` after this call. |

**When / Why:** The two-step design mirrors production gateway flows and makes it easy to drop in a real payment SDK without changing the frontend contract. `create-intent` is called when the user selects a payment method; `confirm` is called after the mock payment UI resolves.

---

### Profile — `/api/profile`

> **Purpose:** Lets authenticated users read and update their profile information (name, phone). The password hash is stripped server-side before the response is sent.  
> **Used by:** `useProfile.ts` → `ProfilePage.tsx`.  
> **Auth:** Both routes require a valid JWT.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/profile` | ✓ | Returns the current user's profile (name, email, phone, stats). Stats include total trips, saved amount, and loyalty status (Bronze/Silver/Gold). |
| PUT | `/api/profile` | ✓ | Partially updates the user's `name` and/or `phone`. Uses `express-validator` to ensure name is non-empty if provided. Returns the updated profile. |

**When / Why:** `GET /api/profile` is called on `ProfilePage` mount via React Query. `PUT /api/profile` is triggered when the user saves edits in the profile edit form.

---

### Tracking — `/api/tracking`

> **Purpose:** Provides real-time vehicle position data for a booked trip. The REST endpoint returns a snapshot of the current position; the Socket.IO layer (connected in `index.ts`) pushes live position updates to the client every few seconds.  
> **Used by:** `TrackingPage.tsx`, Leaflet map component.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/tracking/:bookingId` | ✗ | Returns a mock position snapshot for the booking, including origin/destination coordinates, vehicle type, ETA, distance, time remaining, current status (`on-time` / `delayed`), and a step-by-step journey timeline. |

**When / Why:** Called on `TrackingPage` mount to get the initial map state. The Socket.IO connection (`ws://localhost:3001`) then takes over to push position updates in real time, which moves the vehicle marker on the Leaflet map.

---

### Auth Middleware

The `requireAuth` middleware reads the `Authorization: Bearer <token>` header, verifies the JWT signature, and attaches `userId` and `userEmail` to the request object. Any route that calls `requireAuth` will return `401 Unauthorized` if the token is missing, malformed, or expired. The frontend's Axios interceptor in `api.ts` catches 401 responses globally and redirects the user to `/auth`.

---

### Amadeus Integration — `services/amadeus.ts`

> **Purpose:** Enriches domestic search results with live flight prices from the [Amadeus Flight Offers Search API](https://developers.amadeus.com/self-service/category/flights/api-doc/flight-offers-search).  
> **When used:** Only when `AMADEUS_API_KEY` and `AMADEUS_API_SECRET` are set in `.env`. Otherwise `enrichFlightsWithAmadeus()` returns the mock results untouched.  
> **Flow:** Fetches an OAuth2 `client_credentials` token → calls `/v2/shopping/flight-offers` → maps the response onto the app's internal result schema → merges live prices into the mock results array.

---

## License

MIT