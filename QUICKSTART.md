# 🚀 Quick Start Guide

## Step 1: Setup MySQL Database

Open MySQL CLI and run:

```sql
CREATE DATABASE aura_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'aura_user'@'localhost' IDENTIFIED BY 'aura_password';
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Step 2: Start Backend (Django)

Open a terminal and run:

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend will be available at: **http://localhost:8000**

## Step 3: Start Frontend (React + Vite)

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at: **http://localhost:5173** (or 5174 if 5173 is busy)

## Step 4: Access the App

1. Open your browser and go to the frontend URL
2. Click "Enter the Cosmos" 🚀
3. Select your campus
4. Sign up with:
   - Username: your_username
   - Email: your_email@example.com
   - Password: your_password
5. Start exploring Aura! ✨

## 🎯 Test Credentials

You can create any account you want. The backend will store it in MySQL.

## 📱 Features to Try

1. **Feed** - View posts from other students
2. **Profile** - See your Aura score and badges
3. **Clubs** - Join campus clubs
4. **Events** - Attend campus events
5. **Quests** - Complete challenges for points
6. **Leaderboard** - See top students

## 🐛 Troubleshooting

### Backend Issues

- **MySQL Connection Error**: Check if MySQL is running and credentials are correct in `backend/aura_backend/settings.py`
- **Port 8000 in use**: Stop other Django servers or change port: `python manage.py runserver 8001`

### Frontend Issues

- **Port 5173 in use**: Vite will automatically try another port (5174, 5175, etc.)
- **API Connection Error**: Make sure Django backend is running on port 8000
- **CORS Error**: Check CORS settings in `backend/aura_backend/settings.py`

### Node Version Warning

If you see a Node.js version warning, you can:
- Upgrade Node.js to v22.12.0 or higher
- Or downgrade Vite in package.json (not recommended)
- The app should still work despite the warning

## 🎨 Customization

### Change Campus List

Edit `frontend/src/data/campuses.js`

### Add More Clubs

Edit `frontend/src/data/clubs.js`

### Modify Theme Colors

Edit `frontend/src/index.css` - look for color values like `#00bfff`, `#ec4899`, etc.

## 🌟 Enjoy Aura!

Your cosmic campus social network is ready! ✨
