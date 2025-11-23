import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Navigation = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { path: '/feed', icon: '🏠', label: 'Feed' },
    { path: '/clubs', icon: '🎭', label: 'Clubs' },
    { path: '/events', icon: '📅', label: 'Events' },
    { path: '/quests', icon: '🎯', label: 'Quests' },
    { path: '/leaderboard', icon: '🏆', label: 'Board' }
  ];

  return (
    <nav className="glass" style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <motion.div 
          style={styles.logo}
          whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/feed')}
          animate={{
            textShadow: [
              "0 0 20px rgba(0, 191, 255, 0.5)",
              "0 0 40px rgba(236, 72, 153, 0.8)",
              "0 0 20px rgba(0, 191, 255, 0.5)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="neon-text">✨ AURA</span>
        </motion.div>

        {/* Nav Items */}
        <div style={styles.navItems}>
          {navItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {})
              })}
            >
              <div style={styles.navContent}>
                <span style={styles.icon}>{item.icon}</span>
                <span style={styles.label}>{item.label}</span>
              </div>
            </NavLink>
          ))}
        </div>

        {/* Profile Dropdown */}
        <div style={styles.profileSection}>
          <div
            style={styles.profileButton}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div style={styles.avatar}>
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span style={{ fontSize: '12px', color: '#262626' }}>
              {showProfileMenu ? '▲' : '▼'}
            </span>
          </div>

          <AnimatePresence>
            {showProfileMenu && (
              <motion.div
                className="glass"
                style={styles.dropdown}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  style={styles.dropdownItem}
                  onClick={() => {
                    navigate('/profile');
                    setShowProfileMenu(false);
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#fafafa'}
                  onMouseLeave={(e) => e.target.style.background = 'transparent'}
                >
                  <span>👤</span>
                  <span>My Profile</span>
                </div>
                
                <div
                  style={styles.dropdownItem}
                  onClick={() => alert('Settings feature coming soon! ⚙️')}
                  onMouseEnter={(e) => e.target.style.background = '#fafafa'}
                  onMouseLeave={(e) => e.target.style.background = 'transparent'}
                >
                  <span>⚙️</span>
                  <span>Settings</span>
                </div>
                
                <div
                  style={styles.dropdownItem}
                  onClick={() => {
                    setDarkMode(!darkMode);
                    alert(darkMode ? '☀️ Light mode coming soon!' : '🌙 Already in light mode!');
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#fafafa'}
                  onMouseLeave={(e) => e.target.style.background = 'transparent'}
                >
                  <span>{darkMode ? '🌙' : '☀️'}</span>
                  <span>{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
                </div>
                
                <div style={styles.divider} />
                
                <div
                  style={{...styles.dropdownItem, color: '#ed4956'}}
                  onClick={handleLogout}
                  onMouseEnter={(e) => e.target.style.background = '#fafafa'}
                  onMouseLeave={(e) => e.target.style.background = 'transparent'}
                >
                  <span>🚪</span>
                  <span>Logout</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    marginBottom: 0,
    background: '#ffffff',
    borderBottom: '1px solid #dbdbdb'
  },
  container: {
    maxWidth: '975px',
    margin: '0 auto',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px'
  },
  logo: {
    fontSize: '24px',
    fontWeight: '700',
    cursor: 'pointer',
    userSelect: 'none',
    color: '#262626',
    fontFamily: "'Segoe UI', sans-serif"
  },
  navItems: {
    display: 'flex',
    gap: '8px',
    flex: 1,
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  navItem: {
    textDecoration: 'none',
    color: '#262626',
    padding: '8px 12px',
    borderRadius: '8px',
    transition: 'background 0.2s ease'
  },
  navItemActive: {
    fontWeight: '600'
  },
  navContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  icon: {
    fontSize: '24px',
    display: 'inline-block'
  },
  label: {
    fontSize: '14px',
    fontWeight: '400'
  },
  profileSection: {
    position: 'relative'
  },
  profileButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    background: 'transparent',
    border: '1px solid #dbdbdb',
    userSelect: 'none',
    transition: 'background 0.2s ease'
  },
  avatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: '#0095f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    fontSize: '14px',
    color: '#ffffff'
  },
  dropdown: {
    position: 'absolute',
    top: '50px',
    right: '0',
    minWidth: '230px',
    padding: '8px 0',
    zIndex: 1001,
    background: '#ffffff',
    border: '1px solid #dbdbdb',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 16px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background 0.2s ease',
    userSelect: 'none',
    color: '#262626'
  },
  divider: {
    height: '1px',
    background: '#dbdbdb',
    margin: '4px 0'
  },
  // Responsive styles
  '@media (max-width: 768px)': {
    container: {
      padding: '10px 15px'
    },
    logo: {
      fontSize: '24px'
    },
    navItems: {
      gap: '4px'
    },
    label: {
      display: 'none'
    }
  }
};

export default Navigation;
