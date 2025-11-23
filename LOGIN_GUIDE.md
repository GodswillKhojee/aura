# 🔐 Aura Login Guide

## Quick Start Options

### Option 1: Demo User (Fastest! ⚡)
1. Go to the Auth page
2. Click **"🚀 Continue as Demo User"** button
3. You're in! No registration needed

### Option 2: Create New Account
1. Go to the Auth page
2. Make sure you're on **"Sign Up"** tab
3. Enter:
   - **Username**: Choose any unique username (e.g., `john_doe_123`)
   - **Email**: Any email format (e.g., `john@example.com`)
   - **Password**: Any password (e.g., `password123`)
4. Click **"Sign Up"**
5. You're automatically logged in!

### Option 3: Login with Existing Account
1. First, make sure you've created an account (see Option 2)
2. Go to the Auth page
3. Switch to **"Login"** tab
4. Enter the **same username and password** you used to sign up
5. Click **"Login"**

## 🚨 Common Issues & Solutions

### Issue: "Invalid credentials" (401 Error)
**Problem**: You're trying to login with an account that doesn't exist

**Solutions**:
- ✅ **Use Demo User** - Click the "Continue as Demo User" button
- ✅ **Sign Up First** - Switch to Sign Up tab and create an account
- ✅ **Check Username** - Make sure you're using the exact username you signed up with

### Issue: "Username already exists" (400 Error)
**Problem**: Someone already used that username

**Solutions**:
- ✅ **Try Logging In** - Switch to Login tab and use that username
- ✅ **Use Different Username** - Add numbers or underscores (e.g., `john_doe_2025`)
- ✅ **Use Demo User** - Skip registration entirely

### Issue: "Email already exists" (400 Error)
**Problem**: That email is already registered

**Solutions**:
- ✅ **Try Logging In** - Switch to Login tab
- ✅ **Use Different Email** - Try another email address
- ✅ **Use Demo User** - Skip registration entirely

## 💡 Pro Tips

### For Testing/Development:
- **Use Demo User** - Fastest way to test the app
- No backend needed for demo mode
- All features work the same

### For Real Usage:
1. **Sign Up Once** - Create your account
2. **Remember Credentials** - Write them down
3. **Login Anytime** - Use the same credentials

### Username Tips:
- Use lowercase letters
- Add numbers for uniqueness
- Examples: `john_doe`, `jane_2025`, `dev_user_123`

### Password Tips:
- Any password works (this is a demo app)
- For testing: `password123`, `test123`, etc.
- Remember it for login!

## 🎯 Recommended Flow

### First Time Users:
```
1. Click "Enter the Cosmos" 🚀
2. Select your campus
3. Click "🚀 Continue as Demo User"
4. Start exploring! ✨
```

### Want to Create Account:
```
1. Click "Enter the Cosmos" 🚀
2. Select your campus
3. Click "Sign Up" tab
4. Fill in details (username, email, password)
5. Click "Sign Up" button
6. You're in! 🎉
```

### Returning Users:
```
1. Click "Enter the Cosmos" 🚀
2. Select your campus
3. Click "Login" tab
4. Enter your username and password
5. Click "Login" button
6. Welcome back! 👋
```

## 🔍 Debugging

### Check Backend Status:
- Backend should be running on `http://localhost:8000`
- Check terminal for Django server logs
- Look for any error messages

### Check Frontend Status:
- Frontend should be running on `http://localhost:5174`
- Open browser console (F12)
- Look for network errors

### Test Backend Directly:
```bash
# Test if backend is responding
curl http://localhost:8000/auth/me
```

## 📊 Database Info

### SQLite Database:
- Location: `backend/db.sqlite3`
- Stores all user accounts
- Automatically created on first run

### View Users:
```bash
cd backend
python manage.py shell
>>> from django.contrib.auth.models import User
>>> User.objects.all()
```

### Delete All Users (Fresh Start):
```bash
cd backend
python manage.py shell
>>> from django.contrib.auth.models import User
>>> User.objects.all().delete()
```

## 🎉 Success Indicators

You're successfully logged in when:
- ✅ You see the Feed page
- ✅ Navigation bar appears at top
- ✅ You can see posts and stories
- ✅ Profile dropdown shows your username

## 🆘 Still Having Issues?

1. **Try Demo User** - Always works!
2. **Clear Browser Cache** - Ctrl+Shift+Delete
3. **Restart Backend** - Stop and start Django server
4. **Check Console** - Look for error messages
5. **Use Different Browser** - Try Chrome/Firefox

## 🚀 Quick Commands

### Start Backend:
```bash
cd backend
python manage.py runserver
```

### Start Frontend:
```bash
cd frontend
npm run dev
```

### Create Superuser (Admin):
```bash
cd backend
python manage.py createsuperuser
```

### Access Admin Panel:
```
http://localhost:8000/admin
```

---

**Remember**: The easiest way is to just click **"🚀 Continue as Demo User"**! 

All features work exactly the same, and you can start exploring immediately! ✨
