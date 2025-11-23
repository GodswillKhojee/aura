import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const { selectedCampus } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let result;
      if (isLogin) {
        result = await login(username, password);
      } else {
        result = await register(username, email, password);
      }

      if (result.success) {
        navigate('/feed');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Animated background particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            borderRadius: '50%',
            background: i % 2 === 0 ? '#00bfff' : '#ec4899',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        />
      ))}
      
      <motion.div
        className="glass"
        initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 15
        }}
        style={styles.formContainer}
      >
        <h1 className="text-gradient" style={styles.title}>
          {isLogin ? 'Welcome Back' : 'Join Aura'}
        </h1>
        <p style={styles.subtitle}>
          {selectedCampus ? `${selectedCampus.name}` : 'Campus Community'}
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={styles.input}
          />

          {!isLogin && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          )}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          {error && (
            <div style={styles.errorBox}>
              <p style={styles.error}>{error}</p>
              {error.includes('Invalid credentials') && (
                <p style={styles.errorHint}>
                  💡 Tip: Try signing up first or use the Demo User button below
                </p>
              )}
              {error.includes('already exists') && (
                <p style={styles.errorHint}>
                  💡 Tip: This account exists, try logging in instead
                </p>
              )}
            </div>
          )}

          <motion.button
            type="submit"
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            style={styles.submitBtn}
          >
            {loading ? 'Loading...' : isLogin ? 'Login' : 'Sign Up'}
          </motion.button>
        </form>

        <p style={styles.toggle}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            style={styles.toggleLink}
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>

        <div style={styles.divider}>
          <span style={styles.dividerText}>OR</span>
        </div>

        <motion.button
          type="button"
          className="btn-secondary"
          onClick={() => {
            // Skip authentication for demo
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', JSON.stringify({
              username: 'demo_user',
              email: 'demo@aura.com'
            }));
            navigate('/feed');
            window.location.reload(); // Reload to update auth state
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={styles.demoBtn}
        >
          🚀 Continue as Demo User
        </motion.button>
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  formContainer: {
    maxWidth: '450px',
    width: '100%',
    padding: '40px'
  },
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    marginBottom: '10px',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '30px',
    textAlign: 'center'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  input: {
    marginBottom: '0'
  },
  errorBox: {
    marginBottom: '10px'
  },
  error: {
    color: '#ff4444',
    fontSize: '14px',
    textAlign: 'center',
    marginBottom: '5px'
  },
  errorHint: {
    color: '#00bfff',
    fontSize: '12px',
    textAlign: 'center',
    fontStyle: 'italic'
  },
  submitBtn: {
    width: '100%',
    marginTop: '10px'
  },
  toggle: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)'
  },
  toggleLink: {
    color: '#00bfff',
    cursor: 'pointer',
    fontWeight: '600'
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    margin: '20px 0',
    color: 'rgba(255, 255, 255, 0.5)'
  },
  dividerText: {
    padding: '0 10px',
    fontSize: '12px'
  },
  demoBtn: {
    width: '100%',
    marginTop: '10px'
  }
};

export default Auth;
