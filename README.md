# ✨ AURA - Cosmic Campus Social Media Platform

A cosmos-themed, Instagram-style social media platform for college campuses built with React (Vite) and Django.

## 🌟 Features

- **Cosmic Theme**: Beautiful glassmorphism design with nebula backgrounds and neon accents
- **Campus-Based**: Select your campus and connect with your community
- **Social Feed**: Instagram-like feed with posts, likes, and comments
- **Clubs**: Join campus clubs and stay updated with their events
- **Events**: Discover and attend campus events
- **Quests**: Complete challenges to earn Aura points and badges
- **Leaderboard**: Compete with other students for the top spot
- **Profile**: Showcase your Aura score, badges, and mood

## 🛠️ Tech Stack

### Frontend
- **React 19** with Vite
- **React Router v6** for navigation
- **Framer Motion** for animations
- **Axios** for API calls
- Cosmic glassmorphism design

### Backend
- **Django 4.2** (Python)
- **MySQL** database
- **Django CORS Headers** for cross-origin requests
- Session-based authentication

## 📁 Project Structure

```
aura-project/
├── backend/                 # Django backend
│   ├── aura_backend/       # Main Django project
│   │   ├── settings.py     # Django settings
│   │   ├── urls.py         # URL routing
│   │   └── ...
│   ├── authentication/     # Auth app
│   │   ├── views.py        # Auth endpoints
│   │   ├── urls.py         # Auth routes
│   │   └── ...
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/               # React frontend (Vite)
    ├── src/
    │   ├── components/     # Reusable components
    │   │   └── Navigation.jsx
    │   ├── context/        # React Context
    │   │   ├── AuthContext.jsx
    │   │   └── AppContext.jsx
    │   ├── data/           # Sample data
    │   │   ├── campuses.js
    │   │   ├── clubs.js
    │   │   ├── events.js
    │   │   ├── posts.js
    │   │   ├── users.js
    │   │   ├── quests.js
    │   │   └── leaderboard.js
    │   ├── pages/          # Page components
    │   │   ├── Intro.jsx
    │   │   ├── CampusSelection.jsx
    │   │   ├── Auth.jsx
    │   │   ├── Feed.jsx
    │   │   ├── Profile.jsx
    │   │   ├── Clubs.jsx
    │   │   ├── Events.jsx
    │   │   ├── Leaderboard.jsx
    │   │   └── Quests.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.19.0 or >=22.12.0)
- Python 3.8+
- MySQL Server

### Backend Setup

1. **Create MySQL Database**

```bash
mysql -u root -p
```

```sql
CREATE DATABASE aura_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'aura_user'@'localhost' IDENTIFIED BY 'aura_password';
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

2. **Install Python Dependencies**

```bash
cd backend
pip install -r requirements.txt
```

3. **Run Migrations**

```bash
python manage.py migrate
```

4. **Start Django Server**

```bash
python manage.py runserver
```

Backend will run on `http://localhost:8000`

### Frontend Setup

1. **Install Dependencies**

```bash
cd frontend
npm install
```

2. **Start Development Server**

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🎮 Usage

1. Open `http://localhost:5173` in your browser
2. Click "Enter the Cosmos" on the intro page
3. Select your campus
4. Sign up or login with your credentials
5. Explore the cosmic campus social network!

## 🔐 Authentication

The backend handles authentication only:
- **POST** `/auth/register` - Register new user
- **POST** `/auth/login` - Login user
- **POST** `/auth/logout` - Logout user
- **GET** `/auth/me` - Get current user info

All other data (posts, clubs, events, etc.) is stored in the frontend as sample data.

## 🎨 Design Features

- **Glassmorphism**: Semi-transparent cards with blur effects
- **Neon Accents**: Glowing text and buttons
- **Cosmic Colors**: Deep purples, blues, and pinks
- **Smooth Animations**: Framer Motion for page transitions and interactions
- **Responsive**: Works on desktop and mobile devices

## 📝 Sample Data

The app includes sample data for:
- 5 campuses (Chitkara, Thapar, IIT Delhi, IIT Bombay, BITS Pilani)
- 4 clubs (GFG, GDG, Vibenz, Dhwani)
- 3 users with profiles
- 3 posts with likes and comments
- 3 events
- 4 quests
- Leaderboard rankings

## 🔧 Configuration

### Backend Configuration

Edit `backend/aura_backend/settings.py` to change:
- Database credentials
- CORS allowed origins
- Secret key (for production)

### Frontend Configuration

Edit `frontend/src/context/AuthContext.jsx` to change:
- API URL (default: `http://localhost:8000/auth`)

## 🚧 Future Enhancements

- Real-time chat functionality
- Image/video upload for posts
- Push notifications
- Mobile app (React Native)
- Advanced search and filters
- Direct messaging
- Story feature
- Live events streaming

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributing

Feel free to fork this project and submit pull requests!

## 🌌 Enjoy Your Cosmic Journey! ✨
