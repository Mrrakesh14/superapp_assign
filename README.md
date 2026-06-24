# 🚀 Super App — Frontend Assignment

A multi-feature React dashboard combining user registration, category selection, weather, news, a countdown timer, notes, and movie recommendations in a single cohesive app.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Registration | Validated multi-field form (Name, Username, Email, Mobile) |
| 🎬 Category Selection | Pick ≥3 genres to personalise your experience |
| ☀️ Weather Widget | Live weather via OpenWeatherMap + geolocation |
| 📰 News Widget | Auto-rotating headlines every 3 seconds |
| ⏱ Timer Widget | Countdown with start / pause / resume / reset |
| 📝 Notes Widget | Persisted in `localStorage`, real-time word count |
| 🎥 Entertainment | OMDB movies by selected genres + detail modal |
| 🔒 Route Guards | Protected routes — cannot skip registration or categories |

---

## 🛠 Tech Stack

- **React 18** with Vite
- **React Router DOM v6** — client-side routing with protected routes
- **Zustand** — lightweight global state management
- **Axios** — HTTP client for API calls
- **CSS Modules / plain CSS** — no UI libraries (as per spec)
- **Google Fonts** — Space Grotesk + Inter

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/super-app.git
cd super-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure API Keys

Copy the example env file and fill in your keys:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
VITE_NEWS_API_KEY=your_newsapi_key
VITE_MOVIES_API_KEY=your_omdb_api_key
```

**Where to get keys:**
- **Weather**: [openweathermap.org/api](https://openweathermap.org/api) — free tier works
- **News**: [newsapi.org](https://newsapi.org) — free developer plan
- **Movies**: [omdbapi.com](https://www.omdbapi.com) — free tier (1000 req/day)

> **Note:** The app gracefully falls back to mock/demo data if API keys aren't set, so you can explore the UI immediately.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for production

```bash
npm run build
npm run preview
```

---

## 🗂 Project Structure

```
super-app/
├── public/
├── src/
│   ├── components/
│   │   ├── CategoryCard.jsx       # Selectable genre card
│   │   ├── UserProfileWidget.jsx  # Dashboard profile block
│   │   ├── WeatherWidget.jsx      # Live weather
│   │   ├── NewsWidget.jsx         # Auto-rotating news
│   │   ├── TimerWidget.jsx        # Countdown timer
│   │   ├── NotesWidget.jsx        # localStorage notes
│   │   ├── MovieCard.jsx          # Movie poster card
│   │   └── MovieModal.jsx         # Movie detail overlay
│   ├── pages/
│   │   ├── Register.jsx           # Step 1: Sign up
│   │   ├── Categories.jsx         # Step 2: Pick genres
│   │   ├── Dashboard.jsx          # Main dashboard
│   │   └── Movies.jsx             # Entertainment page
│   ├── routes/
│   │   └── AppRoutes.jsx          # Route config + guards
│   ├── services/
│   │   └── apiServices.js         # All API calls
│   ├── store/
│   │   └── useStore.js            # Zustand global store
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  # Global design tokens
├── .env.example
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Add your environment variables in the Vercel dashboard under **Project → Settings → Environment Variables**.

## 🚀 Deploy to Netlify

```bash
npm run build
# Drag and drop the `dist/` folder to netlify.com/drop
```

Or connect your GitHub repo and set the build command to `npm run build` and publish directory to `dist`.

---

## 📋 Form Validation Rules

| Field | Rule |
|---|---|
| Name | Required, letters only |
| Username | Required, alphanumeric, no spaces |
| Email | RFC-compliant email format |
| Mobile | Exactly 10 digits |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary bg | `#0a0a0f` |
| Card bg | `#1a1a26` |
| Accent | `#6c63ff` |
| Font display | Space Grotesk |
| Font body | Inter |

---

## 📹 Walkthrough

[Link to screen recording — add yours here]

---

## 👤 Author

Mark Anthony — Frontend Assignment Submission
