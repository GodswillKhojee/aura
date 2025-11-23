# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Backend Issues

#### 1. MySQL Connection Error
**Error**: `django.db.utils.OperationalError: (2003, "Can't connect to MySQL server")`

**Solutions**:
- Check if MySQL is running: `mysql --version`
- Verify MySQL service is started
- Check credentials in `backend/aura_backend/settings.py`
- Ensure database `aura_db` exists
- Verify user `aura_user` has correct permissions

**Fix**:
```sql
-- Run in MySQL CLI
SHOW DATABASES;
SELECT User, Host FROM mysql.user WHERE User='aura_user';
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 2. Port 8000 Already in Use
**Error**: `Error: That port is already in use.`

**Solutions**:
- Stop other Django servers
- Use different port: `python manage.py runserver 8001`
- Kill process using port 8000:
  ```bash
  # Windows
  netstat -ano | findstr :8000
  taskkill /PID <PID> /F
  ```

#### 3. Module Not Found Error
**Error**: `ModuleNotFoundError: No module named 'django'`

**Solutions**:
- Install requirements: `pip install -r requirements.txt`
- Check Python version: `python --version` (need 3.8+)
- Use virtual environment:
  ```bash
  python -m venv venv
  venv\Scripts\activate  # Windows
  pip install -r requirements.txt
  ```

#### 4. Migration Errors
**Error**: `django.db.migrations.exceptions.InconsistentMigrationHistory`

**Solutions**:
- Delete migration files (except `__init__.py`)
- Drop and recreate database
- Run migrations again:
  ```bash
  python manage.py makemigrations
  python manage.py migrate
  ```

#### 5. CORS Errors
**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions**:
- Check `CORS_ALLOWED_ORIGINS` in `settings.py`
- Ensure frontend URL is listed (e.g., `http://localhost:5173`)
- Restart Django server after changes
- Check `CORS_ALLOW_CREDENTIALS = True` is set

### Frontend Issues

#### 1. Port 5173 Already in Use
**Message**: `Port 5173 is in use, trying another one...`

**Solutions**:
- Vite will automatically use next available port (5174, 5175, etc.)
- Note the new port number in terminal
- Update API calls if needed (usually not necessary)
- Or kill process using port 5173

#### 2. Node Version Warning
**Warning**: `You are using Node.js 22.11.0. Vite requires Node.js version 20.19+ or 22.12+`

**Solutions**:
- Upgrade Node.js to v22.12.0 or higher
- Download from: https://nodejs.org/
- Or ignore warning (app should still work)
- Or downgrade Vite version (not recommended)

#### 3. Module Not Found
**Error**: `Cannot find module 'react-router-dom'`

**Solutions**:
- Install dependencies: `npm install`
- Clear cache: `npm cache clean --force`
- Delete `node_modules` and reinstall:
  ```bash
  rmdir /s /q node_modules
  del package-lock.json
  npm install
  ```

#### 4. API Connection Failed
**Error**: `Network Error` or `ERR_CONNECTION_REFUSED`

**Solutions**:
- Ensure Django backend is running on port 8000
- Check API URL in `src/context/AuthContext.jsx`
- Verify CORS settings in Django
- Check browser console for detailed error
- Try accessing `http://localhost:8000/auth/me` directly

#### 5. Blank Page / White Screen
**Error**: Page loads but shows nothing

**Solutions**:
- Check browser console for errors
- Verify all imports are correct
- Check if JavaScript is enabled
- Clear browser cache
- Try incognito/private mode
- Check if `index.html` has `<div id="root"></div>`

#### 6. Styles Not Loading
**Error**: Page loads but looks unstyled

**Solutions**:
- Check if `index.css` is imported in `main.jsx`
- Clear browser cache
- Check browser console for CSS errors
- Verify Vite is running properly
- Check if CSS file path is correct

### Authentication Issues

#### 1. Login Not Working
**Error**: `Invalid credentials` or no response

**Solutions**:
- Check if user exists in database
- Verify password is correct
- Check Django logs for errors
- Ensure backend is running
- Check network tab in browser DevTools
- Verify CSRF token handling

#### 2. Session Not Persisting
**Error**: Logged out after page refresh

**Solutions**:
- Check localStorage in browser DevTools
- Verify `AuthContext` is wrapping app
- Check if `withCredentials: true` in axios calls
- Ensure cookies are enabled in browser
- Check Django session settings

#### 3. Protected Routes Not Working
**Error**: Can access pages without login

**Solutions**:
- Check `ProtectedRoute` component in `App.jsx`
- Verify `isAuthenticated` state in `AuthContext`
- Check if routes are wrapped with `ProtectedRoute`
- Ensure `AuthProvider` wraps entire app

### Database Issues

#### 1. Database Doesn't Exist
**Error**: `Unknown database 'aura_db'`

**Solutions**:
```sql
-- Create database
CREATE DATABASE aura_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 2. Access Denied for User
**Error**: `Access denied for user 'aura_user'@'localhost'`

**Solutions**:
```sql
-- Grant permissions
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;

-- Or recreate user
DROP USER 'aura_user'@'localhost';
CREATE USER 'aura_user'@'localhost' IDENTIFIED BY 'aura_password';
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 3. Table Doesn't Exist
**Error**: `Table 'aura_db.auth_user' doesn't exist`

**Solutions**:
```bash
# Run migrations
python manage.py migrate
```

### Build Issues

#### 1. Vite Build Fails
**Error**: Build errors during `npm run build`

**Solutions**:
- Check for TypeScript errors (if using TS)
- Verify all imports are correct
- Check for unused variables
- Run `npm run lint` to find issues
- Fix all console errors first

#### 2. Django Collectstatic Fails
**Error**: Errors during `python manage.py collectstatic`

**Solutions**:
- Check `STATIC_ROOT` in settings
- Ensure directory exists
- Check file permissions
- Run with `--noinput` flag

### Performance Issues

#### 1. Slow Page Load
**Symptoms**: Pages take long to load

**Solutions**:
- Check network tab in DevTools
- Optimize images (if added)
- Enable React DevTools Profiler
- Check for unnecessary re-renders
- Use React.memo for expensive components

#### 2. Backend Slow Response
**Symptoms**: API calls take long

**Solutions**:
- Check Django debug toolbar
- Optimize database queries
- Add database indexes
- Use query caching
- Check MySQL slow query log

### Development Issues

#### 1. Hot Reload Not Working
**Symptoms**: Changes don't reflect automatically

**Solutions**:
- Restart Vite dev server
- Check if file is saved
- Clear browser cache
- Check Vite config
- Ensure file is in `src/` directory

#### 2. ESLint Errors
**Error**: Linting errors in terminal

**Solutions**:
- Fix errors shown
- Or disable specific rules in `eslint.config.js`
- Or run with `--no-lint` flag (not recommended)
- Use `// eslint-disable-next-line` for specific lines

## Debugging Tips

### Frontend Debugging

1. **Browser DevTools**:
   - Console: Check for JavaScript errors
   - Network: Check API calls and responses
   - Application: Check localStorage and cookies
   - React DevTools: Inspect component state

2. **Console Logging**:
```javascript
console.log('User:', user);
console.log('Auth state:', isAuthenticated);
```

3. **React DevTools**:
   - Install React DevTools extension
   - Inspect component props and state
   - Check Context values

### Backend Debugging

1. **Django Debug Mode**:
   - Ensure `DEBUG = True` in settings
   - Check detailed error pages
   - Use Django debug toolbar

2. **Print Statements**:
```python
print(f"User: {user}")
print(f"Request data: {request.data}")
```

3. **Django Shell**:
```bash
python manage.py shell
>>> from django.contrib.auth.models import User
>>> User.objects.all()
```

4. **Check Logs**:
   - Django prints to console
   - Check for error messages
   - Look for stack traces

## Getting Help

If you're still stuck:

1. **Check Documentation**:
   - README.md
   - FEATURES.md
   - PROJECT_STRUCTURE.md

2. **Search Online**:
   - Django documentation
   - React documentation
   - Stack Overflow

3. **Check Browser Console**:
   - Look for error messages
   - Check network requests
   - Inspect element states

4. **Verify Setup**:
   - MySQL is running
   - Backend is running on port 8000
   - Frontend is running on port 5173/5174
   - All dependencies installed

## Quick Checklist

Before asking for help, verify:

- [ ] MySQL is installed and running
- [ ] Database `aura_db` exists
- [ ] User `aura_user` has permissions
- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] Migrations run (`python manage.py migrate`)
- [ ] Backend running (`python manage.py runserver`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend running (`npm run dev`)
- [ ] No errors in terminal
- [ ] No errors in browser console
- [ ] Correct ports (8000 for backend, 5173/5174 for frontend)

## Emergency Reset

If everything is broken, try this:

### Backend Reset
```bash
cd backend
# Delete database
mysql -u root -p -e "DROP DATABASE IF EXISTS aura_db; CREATE DATABASE aura_db;"
# Reinstall
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Reset
```bash
cd frontend
# Delete and reinstall
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

This should get you back to a working state! 🚀
