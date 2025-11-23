# 📂 Aura Project Structure

## Overview

Aura is split into two main parts:
1. **Backend** (Django + MySQL) - Handles authentication only
2. **Frontend** (React + Vite) - Handles all UI and non-auth data

## Backend Structure

```
backend/
├── aura_backend/              # Main Django project
│   ├── __init__.py
│   ├── settings.py           # ⚙️ Django configuration
│   ├── urls.py               # 🔗 Main URL routing
│   ├── wsgi.py               # 🌐 WSGI config
│   └── asgi.py               # 🌐 ASGI config
│
├── authentication/            # Auth app
│   ├── __init__.py
│   ├── apps.py
│   ├── models.py             # 📦 Uses Django's built-in User model
│   ├── views.py              # 🔐 Auth endpoints (register, login, logout, me)
│   ├── urls.py               # 🔗 Auth routes
│   └── admin.py
│
├── manage.py                  # 🛠️ Django management script
├── requirements.txt           # 📋 Python dependencies
└── README.md                  # 📖 Backend documentation
```

### Backend Endpoints

- `POST /auth/register` - Create new user account
- `POST /auth/login` - Login and create session
- `POST /auth/logout` - Logout and destroy session
- `GET /auth/me` - Get current logged-in user info

## Frontend Structure

```
frontend/
├── src/
│   ├── components/           # 🧩 Reusable components
│   │   └── Navigation.jsx    # Top navigation bar
│   │
│   ├── context/              # 🔄 React Context (State Management)
│   │   ├── AuthContext.jsx   # Authentication state & functions
│   │   └── AppContext.jsx    # App-wide state (posts, users, clubs, etc.)
│   │
│   ├── data/                 # 📊 Sample/Mock Data (Frontend Only)
│   │   ├── campuses.js       # List of campuses
│   │   ├── clubs.js          # Campus clubs with events
│   │   ├── events.js         # Campus events
│   │   ├── posts.js          # Social media posts
│   │   ├── users.js          # User profiles
│   │   ├── quests.js         # Challenges/quests
│   │   └── leaderboard.js    # User rankings
│   │
│   ├── pages/                # 📄 Page Components
│   │   ├── Intro.jsx         # Landing page
│   │   ├── CampusSelection.jsx  # Choose campus
│   │   ├── Auth.jsx          # Login/Signup page
│   │   ├── Feed.jsx          # Main social feed
│   │   ├── Profile.jsx       # User profile
│   │   ├── Clubs.jsx         # Browse clubs
│   │   ├── Events.jsx        # Browse events
│   │   ├── Leaderboard.jsx   # Rankings
│   │   └── Quests.jsx        # Challenges
│   │
│   ├── App.jsx               # 🎯 Main app component with routing
│   ├── main.jsx              # 🚀 Entry point
│   └── index.css             # 🎨 Global styles (cosmic theme)
│
├── public/                   # 📁 Static assets
├── index.html                # 📄 HTML template
├── package.json              # 📦 Node dependencies
├── vite.config.js            # ⚙️ Vite configuration
└── eslint.config.js          # 🔍 ESLint configuration
```

## Data Flow

### Authentication Flow
```
User → Frontend (Auth.jsx)
     → AuthContext (login/register)
     → Axios POST to Django Backend
     → Django validates & creates session
     → Response back to Frontend
     → Store in localStorage + Context
     → Redirect to Feed
```

### Non-Auth Data Flow (All Frontend)
```
User → Page Component (e.g., Feed.jsx)
     → AppContext (posts, users, clubs)
     → Data from /src/data/*.js files
     → Display in UI
     → User interactions update Context state
     → Re-render components
```

## Key Technologies

### Frontend
- **React 19** - UI library
- **Vite** - Build tool (faster than Create React App)
- **React Router v6** - Client-side routing
- **Framer Motion** - Animations
- **Axios** - HTTP requests to backend
- **Context API** - State management

### Backend
- **Django 4.2** - Python web framework
- **MySQL** - Database (only for user accounts)
- **django-cors-headers** - Handle CORS for React
- **Session Authentication** - Built-in Django auth

## Design System

### Colors
- **Background**: `#0b1120`, `#1a1a40`, `#0f172a` (dark navy/purple)
- **Primary**: `#00bfff` (cyan blue)
- **Secondary**: `#ec4899` (pink)
- **Accent**: `#6b21a8` (purple)

### Effects
- **Glassmorphism**: Semi-transparent cards with blur
- **Neon Glow**: Text shadows and box shadows
- **Gradients**: Linear gradients for buttons and text
- **Animations**: Framer Motion for smooth transitions

## File Naming Conventions

- **Components**: PascalCase with `.jsx` extension (e.g., `Navigation.jsx`)
- **Data files**: camelCase with `.js` extension (e.g., `campuses.js`)
- **Styles**: kebab-case with `.css` extension (e.g., `index.css`)

## Important Notes

1. **Backend is minimal** - Only handles user authentication
2. **All other data is frontend-only** - Posts, clubs, events, etc. are mock data
3. **No database for posts** - Everything except users lives in JavaScript arrays
4. **localStorage** - Used to persist auth state across page refreshes
5. **Session-based auth** - Django sessions, not JWT tokens

## Development Workflow

1. Start MySQL database
2. Run Django backend (`python manage.py runserver`)
3. Run React frontend (`npm run dev`)
4. Make changes to code
5. Frontend hot-reloads automatically
6. Backend requires restart for changes

## Production Considerations

For production deployment, you would need to:
1. Set `DEBUG = False` in Django settings
2. Change `SECRET_KEY` to a secure random value
3. Update `ALLOWED_HOSTS` in Django
4. Build frontend (`npm run build`)
5. Serve frontend static files
6. Use a production database (not localhost)
7. Set up proper CORS policies
8. Use HTTPS
9. Add real backend APIs for posts, clubs, events
10. Implement proper error handling and validation

## Next Steps

To extend this project:
1. Add real backend APIs for posts, clubs, events
2. Implement image/video upload
3. Add real-time chat with WebSockets
4. Create mobile app with React Native
5. Add email verification
6. Implement password reset
7. Add search functionality
8. Create admin dashboard
9. Add analytics and insights
10. Implement notifications system
