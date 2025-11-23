# Aura Backend - Django Auth Only

## Setup Instructions

### 1. Install MySQL
Make sure MySQL is installed and running on your system.

### 2. Create Database
```bash
mysql -u root -p
CREATE DATABASE aura_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'aura_user'@'localhost' IDENTIFIED BY 'aura_password';
GRANT ALL PRIVILEGES ON aura_db.* TO 'aura_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 4. Run Migrations
```bash
python manage.py migrate
```

### 5. Start Server
```bash
python manage.py runserver
```

Backend will run on http://localhost:8000

## API Endpoints

- POST `/auth/register` - Register new user
- POST `/auth/login` - Login user
- POST `/auth/logout` - Logout user
- GET `/auth/me` - Get current user info
