# 🌟 Aura - Campus Social Media Platform

A modern, Instagram-inspired social media platform designed specifically for college campuses. Built with React, Django, and a clean, premium UI.

![Aura Platform](https://img.shields.io/badge/Status-Active-success)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![Django](https://img.shields.io/badge/Django-4.2.7-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🏠 **Instagram-like Feed** - Clean, modern social feed with posts, likes, and comments
- 👥 **Campus Communities** - Connect with students from your university
- 🎭 **Clubs & Organizations** - Join clubs and stay updated with events
- 📅 **Event Management** - Discover and attend campus events
- 🎯 **Gamification** - Complete quests, earn badges, and climb the leaderboard
- 👤 **User Profiles** - Showcase your campus presence and achievements
- 🔐 **Secure Authentication** - Django-powered user authentication
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js (v20.19+ or v22.12+)
- Python 3.8+
- MySQL (or use SQLite for development)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/aura.git
cd aura
```

2. **Setup Backend**
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

3. **Setup Frontend**
```bash
cd frontend
npm install
npm run dev
```

4. **Access the app**
- Frontend: http://localhost:5173
- Backend: http://localhost:8000

## 📖 Documentation

- [Quick Start Guide](QUICKSTART.md)
- [Login Guide](LOGIN_GUIDE.md)
- [Features Documentation](FEATURES.md)
- [API Documentation](API_DOCUMENTATION.md)
- [Troubleshooting](TROUBLESHOOTING.md)

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Vite** - Fast build tool
- **React Router v6** - Client-side routing
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client

### Backend
- **Django 4.2** - Python web framework
- **SQLite/MySQL** - Database
- **Django CORS Headers** - CORS support
- **Session Authentication** - Secure auth

## 📁 Project Structure

```
aura-project/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── data/
│   └── package.json
├── backend/           # Django backend
│   ├── aura_backend/
│   ├── authentication/
│   └── requirements.txt
└── docs/             # Documentation
```

## 🎨 Design

Aura features a clean, Instagram-inspired design with:
- Premium white and blue color scheme
- Minimal, elegant UI
- Smooth transitions
- Responsive layout
- Professional typography

## 🔐 Authentication

- User registration and login
- Session-based authentication
- Demo user mode for quick testing
- Secure password hashing

## 📊 Sample Data

The app includes sample data for:
- 5 campuses (Chitkara, Thapar, IIT Delhi, IIT Bombay, BITS Pilani)
- 10 clubs across different categories
- 10 users with profiles
- 10 posts with engagement
- 10 events
- 4 quests with rewards

## 🎯 Key Features

### Social Feed
- Create and share posts
- Like and comment on posts
- Story-style top bar
- Real-time updates

### Clubs
- Browse campus clubs
- Join/leave clubs
- View upcoming events
- Track membership

### Events
- Discover campus events
- RSVP to events
- View event details
- Track attendance

### Gamification
- Complete quests
- Earn Aura points
- Unlock badges
- Climb leaderboard

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Inspired by Instagram's clean design
- Built for college campus communities
- Designed for student engagement

## 📧 Contact

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🌟 Show your support

Give a ⭐️ if this project helped you!

---

**Built with 💜 for campus communities**
