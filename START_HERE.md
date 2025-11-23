# 🌌 Welcome to Aura!

## 👋 New Here? Start Here!

Welcome to **Aura** - your cosmic campus social media platform! This guide will help you get started quickly.

## 🚀 Quick Start (3 Steps)

### Step 1: Setup Database (2 minutes)

Open MySQL CLI and run:

```sql
CREATE DATABASE aura_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'aura_user'@'localhost' IDENTIFIED BY 'aura_password';
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 2: Start Backend (1 minute)

Open a terminal:

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

✅ Backend running on **http://localhost:8000**

### Step 3: Start Frontend (1 minute)

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running on **http://localhost:5173** (or 5174)

## 🎉 You're Ready!

Open your browser and go to the frontend URL. You should see the Aura intro page!

## 📚 What to Read Next?

Choose based on what you want to do:

### 🎯 I want to use the app
→ Just follow the quick start above and start exploring!

### 📖 I want to understand the project
→ Read [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) for a visual guide

### 🔧 I want to customize it
→ Read [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) to understand the code

### 🐛 Something's not working
→ Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for solutions

### 🔌 I want to use the API
→ Read [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for endpoints

### 📋 I want all the details
→ Read [README.md](README.md) for comprehensive documentation

## 📂 All Documentation Files

```
📚 Documentation Index:

Quick Start:
├── START_HERE.md          ← You are here!
├── QUICKSTART.md          → Fast 4-step setup
└── README.md              → Main documentation

Understanding:
├── PROJECT_OVERVIEW.md    → Visual guide
├── PROJECT_STRUCTURE.md   → Architecture details
├── FEATURES.md            → Complete features list
└── SUMMARY.md             → Project summary

Reference:
├── API_DOCUMENTATION.md   → API endpoints
├── TROUBLESHOOTING.md     → Problem solving
└── DOCS_INDEX.md          → Documentation index

Helper Scripts:
├── start-backend.bat      → Windows: Start Django
└── start-frontend.bat     → Windows: Start React
```

## 🎨 What is Aura?

Aura is a **cosmic-themed social media platform** for college campuses with:

- 🏠 **Instagram-like Feed**: Posts, likes, comments, stories
- 👤 **User Profiles**: Aura score, badges, mood
- 🎭 **Campus Clubs**: Join clubs and see their events
- 📅 **Events**: Discover and attend campus events
- 🎯 **Quests**: Complete challenges for points and badges
- 🏆 **Leaderboard**: Compete with other students
- ✨ **Cosmic Design**: Beautiful glassmorphism and neon effects
- 🎬 **Smooth Animations**: Framer Motion throughout

## 🛠️ Tech Stack

**Frontend**: React 19 + Vite + React Router + Framer Motion + Axios
**Backend**: Django 4.2 + MySQL
**Design**: Glassmorphism + Neon + Cosmic theme

## 📊 Sample Data Included

- 5 campuses (Chitkara, Thapar, IIT Delhi, IIT Bombay, BITS Pilani)
- 4 clubs with events
- 3 users with profiles
- 3 posts with likes and comments
- 3 events
- 4 quests
- Leaderboard rankings

## 🎯 First Time Using?

1. **Start the app** (follow Quick Start above)
2. **Open browser** to frontend URL
3. **Click "Enter the Cosmos"** 🚀
4. **Select a campus** (e.g., Chitkara University)
5. **Sign up** with any username, email, and password
6. **Explore!** Check out the feed, clubs, events, quests, and leaderboard

## 💡 Tips

- **Backend must be running** for login/signup to work
- **All other data** (posts, clubs, events) is in the frontend
- **Use Chrome/Firefox** for best experience
- **Check browser console** if something doesn't work
- **Read TROUBLESHOOTING.md** if you encounter issues

## 🎓 Learning Resources

This project demonstrates:
- Full-stack web development
- React hooks and Context API
- Django authentication
- MySQL database integration
- Modern CSS techniques
- Animation libraries
- State management
- API integration

## 🌟 Key Features

```
✅ Authentication (Django + MySQL)
✅ Social Feed (Instagram-like)
✅ User Profiles with stats
✅ Campus Clubs system
✅ Events discovery
✅ Quests & Badges
✅ Leaderboard rankings
✅ Cosmic glassmorphism design
✅ Smooth Framer Motion animations
✅ Responsive layout
✅ Protected routes
✅ Session management
```

## 🔧 Common Issues

### Backend won't start
- Check if MySQL is running
- Verify database exists
- Check credentials in `backend/aura_backend/settings.py`

### Frontend won't start
- Run `npm install` first
- Check if Node.js is installed
- Try deleting `node_modules` and reinstalling

### Can't login
- Make sure backend is running on port 8000
- Check browser console for errors
- Verify CORS settings

### Page is blank
- Check browser console for errors
- Make sure frontend is running
- Try clearing browser cache

**For more solutions, see [TROUBLESHOOTING.md](TROUBLESHOOTING.md)**

## 📞 Need Help?

1. **Check the documentation** - Most answers are in the docs
2. **Read error messages** - They usually tell you what's wrong
3. **Check browser console** - Look for JavaScript errors
4. **Check terminal output** - Look for backend errors
5. **Read TROUBLESHOOTING.md** - Common issues and solutions

## 🎉 Ready to Start?

Great! Here's your checklist:

- [ ] MySQL installed and running
- [ ] Database created (see Step 1)
- [ ] Backend running (see Step 2)
- [ ] Frontend running (see Step 3)
- [ ] Browser open to frontend URL
- [ ] Ready to explore! 🚀

## 🌌 Enjoy Your Cosmic Journey!

Aura is ready to use right out of the box. Explore the features, customize the code, and make it your own!

**May your cosmic journey be smooth! ✨**

---

## 📚 Quick Links

- [Main Documentation](README.md)
- [Quick Start Guide](QUICKSTART.md)
- [Visual Overview](PROJECT_OVERVIEW.md)
- [Features List](FEATURES.md)
- [Troubleshooting](TROUBLESHOOTING.md)
- [API Documentation](API_DOCUMENTATION.md)

---

**Built with 💜 for the cosmic campus community**

**Version**: 1.0.0 | **Status**: ✅ Complete | **Date**: November 23, 2025
