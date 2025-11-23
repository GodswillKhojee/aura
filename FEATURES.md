# ✨ Aura Features Documentation

## 🎨 Design Features

### Cosmic Theme
- **Dark Space Background**: Deep navy and purple gradients
- **Glassmorphism**: Semi-transparent cards with blur effects
- **Neon Accents**: Glowing cyan and pink highlights
- **Starfield Animation**: Twinkling stars in the background
- **Smooth Animations**: Framer Motion for all interactions

### Responsive Design
- Works on desktop, tablet, and mobile
- Adaptive navigation (bottom bar on mobile, top bar on desktop)
- Touch-friendly buttons and interactions

## 📱 Pages & Features

### 1. Intro Page (`/`)
**Purpose**: Landing page to welcome users

**Features**:
- Animated Aura logo with neon glow
- Pulsing "Enter the Cosmos" button
- Starfield background animation
- Smooth fade-in transitions

### 2. Campus Selection (`/campus-selection`)
**Purpose**: Choose your university

**Features**:
- Grid of available campuses
- Hover animations on campus cards
- Campus logos (placeholder circles with initials)
- Staggered card animations

**Available Campuses**:
- Chitkara University
- Thapar University
- IIT Delhi
- IIT Bombay
- BITS Pilani

### 3. Authentication (`/auth`)
**Purpose**: Login or sign up

**Features**:
- Toggle between login and signup forms
- Real-time form validation
- Error messages from backend
- Glassmorphism card design
- Connected to Django backend (MySQL)

**Backend Integration**:
- POST to `/auth/register` for signup
- POST to `/auth/login` for login
- Session-based authentication
- Stores user data in localStorage

### 4. Feed (`/feed`)
**Purpose**: Main social media feed (Instagram-like)

**Features**:
- **Stories Bar**: Horizontal scrollable stories (like Instagram)
- **Post Cards**: 
  - User avatar and name
  - Post media (image/video placeholder)
  - Like, comment, share buttons
  - Caption with hashtags
  - Comments section
  - Add comment functionality
- **Real-time Updates**: Like and comment in real-time
- **Infinite Scroll Ready**: Can be extended

**Sample Data**:
- 3 posts from different users
- Posts from GFG, Vibenz, and GDG clubs
- Likes and comments

### 5. Profile (`/profile`)
**Purpose**: User profile page

**Features**:
- **Profile Header**:
  - Large avatar
  - Name and email
  - Bio
- **Stats Dashboard**:
  - Aura Score (points)
  - Post count
  - Clubs joined
- **Badges Section**: Display earned badges
- **Mood Display**: Current cosmic mood
- **Posts Grid**: Instagram-style grid of user's posts

**Sample User**:
- Aman Kumar (user1)
- 380 Aura Score
- Badges: Stargazer, CodeBlitz
- Mood: Stellar Focus

### 6. Clubs (`/clubs`)
**Purpose**: Browse and join campus clubs

**Features**:
- **Club Cards**:
  - Club logo and name
  - Member count
  - Description
  - Upcoming events list
  - Join button
- **Hover Effects**: Cards lift on hover
- **Event Preview**: See next 2 events per club

**Available Clubs** (Chitkara):
- **GFG**: Coding and hackathons (450 members)
- **GDG**: Google Developer Group (380 members)
- **Vibenz**: Cultural and dance (520 members)
- **Dhwani**: Music and bands (290 members)

### 7. Events (`/events`)
**Purpose**: Discover campus events

**Features**:
- **Event Cards**:
  - Event banner (placeholder)
  - Title and description
  - Date and time
  - Location
  - Attendee count
  - Attend button
- **Event Details**:
  - 📅 Date/time
  - 📍 Location
  - 👥 Attendees (current/max)

**Sample Events**:
- Hackathon 2025 (GFG)
- Dance Night (Vibenz)
- Firebase Workshop (GDG)

### 8. Leaderboard (`/leaderboard`)
**Purpose**: Campus rankings

**Features**:
- **Top 3 Medals**: 🥇🥈🥉 for top 3 users
- **User Entries**:
  - Rank number
  - Avatar
  - Name
  - Badges
  - Aura points
- **Gradient Points**: Colorful point display
- **Animated Entry**: Staggered fade-in

**Current Rankings**:
1. Rahul Sharma - 420 points
2. Aman Kumar - 380 points
3. Simran Kaur - 250 points

### 9. Quests (`/quests`)
**Purpose**: Challenges to earn points

**Features**:
- **Quest Cards**:
  - Quest icon (🎯 or ✅)
  - Point reward
  - Title and description
  - Badge reward
  - Completion count
  - Start/Completed status
- **Visual Feedback**: Completed quests are dimmed
- **Reward Display**: Shows badge earned

**Available Quests**:
- First Post (50 pts) → Cosmic Starter badge
- Join 3 Clubs (100 pts) → Social Butterfly badge
- Attend 5 Events (150 pts) → Event Explorer badge
- Reach 500 Aura Score (200 pts) → Aura Master badge

### 10. Navigation
**Purpose**: App-wide navigation

**Features**:
- **Sticky Top Bar**: Always visible
- **Logo**: Aura with neon effect
- **Nav Items**:
  - 🏠 Feed
  - 👤 Profile
  - 🎭 Clubs
  - 📅 Events
  - 🎯 Quests
  - 🏆 Leaderboard
- **Active State**: Highlighted current page
- **Logout Button**: Ends session
- **Hover Animations**: Scale on hover

## 🔐 Authentication System

### Registration
- Username (unique)
- Email (unique)
- Password (hashed by Django)
- Stored in MySQL database

### Login
- Username + password validation
- Creates Django session
- Returns user data to frontend
- Stored in localStorage

### Session Management
- Session-based (not JWT)
- Persists across page refreshes
- Logout clears session and localStorage

### Protected Routes
- All pages except intro, campus selection, and auth require login
- Automatic redirect to auth page if not logged in

## 📊 Data Management

### Backend Data (MySQL)
- User accounts only
- Username, email, password (hashed)

### Frontend Data (JavaScript)
All other data lives in `/src/data/`:
- **campuses.js**: List of universities
- **clubs.js**: Campus clubs with events
- **events.js**: Campus events
- **posts.js**: Social media posts
- **users.js**: User profiles (sample)
- **quests.js**: Challenges
- **leaderboard.js**: Rankings

### State Management
- **AuthContext**: Authentication state
- **AppContext**: App-wide state (posts, users, clubs, events)
- **localStorage**: Persist auth across refreshes

## 🎭 Animations

### Page Transitions
- Fade in on mount
- Slide up effect
- Staggered children animations

### Interactive Elements
- **Buttons**: Scale on hover/tap
- **Cards**: Lift on hover, shadow increase
- **Icons**: Pulse and glow effects
- **Stars**: Twinkle animation

### Framer Motion Features
- `initial`, `animate`, `transition` props
- `whileHover`, `whileTap` for interactions
- Staggered animations with `delay`

## 🎨 Styling System

### CSS Classes
- `.glass`: Glassmorphism effect
- `.glass-dark`: Darker glass variant
- `.btn-primary`: Gradient button
- `.btn-secondary`: Outlined button
- `.card`: Standard card style
- `.text-gradient`: Gradient text
- `.neon-text`: Glowing text

### Color Palette
```css
--bg-dark: #0b1120
--bg-purple: #1a1a40
--bg-navy: #0f172a
--primary: #00bfff (cyan)
--secondary: #ec4899 (pink)
--accent: #6b21a8 (purple)
```

## 🚀 Performance

### Optimizations
- Vite for fast builds
- Code splitting with React Router
- Lazy loading ready
- Minimal dependencies
- Efficient re-renders with Context

### Bundle Size
- React 19 (modern, smaller)
- Framer Motion (tree-shakeable)
- Axios (lightweight)
- No heavy UI libraries

## 🔮 Future Features (Not Implemented)

These features are mentioned in the prompt but not yet implemented:

1. **Mood Nebula**: Interactive mood selector
2. **Galaxy Map**: Visual campus map
3. **Marketplace**: Buy/sell items
4. **Stargazing Lounge**: Real-time chat
5. **Docs/About**: Documentation pages
6. **Post Create Modal**: Create new posts
7. **Comments Modal**: Expanded comments view
8. **Edit Profile**: Update user info
9. **Friends (Aura Links)**: Friend system
10. **Club Detail**: Individual club pages
11. **Event Detail**: Individual event pages
12. **Search/Explore**: Search functionality

## 📱 Mobile Experience

### Responsive Features
- Touch-friendly buttons (larger tap targets)
- Swipeable stories bar
- Bottom navigation (can be added)
- Optimized card sizes
- Readable font sizes

### Mobile-First Design
- Flexbox and Grid layouts
- Relative units (rem, %, vh/vw)
- Media queries ready
- Touch gestures supported

## 🎯 User Journey

1. **First Visit**:
   - See intro page
   - Click "Enter the Cosmos"
   - Select campus
   - Sign up
   - Redirected to feed

2. **Returning User**:
   - Auto-login from localStorage
   - Direct to feed
   - Browse content
   - Interact with posts

3. **Typical Session**:
   - Check feed for new posts
   - Like and comment
   - Browse clubs
   - Check upcoming events
   - Complete quests
   - Check leaderboard position
   - View profile

## 🌟 Unique Selling Points

1. **Cosmic Theme**: Unique space aesthetic
2. **Campus-Focused**: Built for college communities
3. **Gamification**: Quests, badges, leaderboard
4. **Club Integration**: Connect clubs with students
5. **Event Discovery**: Never miss campus events
6. **Beautiful UI**: Modern glassmorphism design
7. **Smooth Animations**: Delightful interactions
8. **Easy to Use**: Instagram-familiar interface

## 🎓 Educational Value

This project demonstrates:
- Full-stack development
- React hooks and Context API
- Django REST principles
- MySQL database integration
- Authentication systems
- Responsive design
- Animation libraries
- State management
- Routing in SPAs
- API integration
- Modern CSS techniques
