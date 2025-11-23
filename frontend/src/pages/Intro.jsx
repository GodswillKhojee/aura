import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Intro = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={styles.content}
      >
        <motion.h1
          className="neon-text"
          style={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            animate={{ 
              textShadow: [
                "0 0 10px rgba(0, 191, 255, 0.8)",
                "0 0 30px rgba(0, 191, 255, 1)",
                "0 0 10px rgba(0, 191, 255, 0.8)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨ AURA ✨
          </motion.span>
        </motion.h1>
        
        <motion.p 
          style={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Your Cosmic Campus Social Network
        </motion.p>
        
        <motion.p 
          style={styles.description}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Connect with your campus community in a whole new dimension
        </motion.p>
        
        <motion.button
          className="btn-primary"
          onClick={() => navigate('/campus-selection')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 0 30px rgba(0, 191, 255, 0.8)"
          }}
          whileTap={{ scale: 0.95 }}
          style={styles.button}
        >
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Enter the Cosmos 🚀
          </motion.span>
        </motion.button>
      </motion.div>
      
      {/* Enhanced stars with different sizes and speeds */}
      <div style={styles.stars}>
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            style={{
              ...styles.star,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
            }}
          />
        ))}
      </div>
      
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          initial={{ y: "100vh", x: `${Math.random() * 100}vw` }}
          animate={{ 
            y: "-100vh",
            x: `${Math.random() * 100}vw`
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: 'rgba(236, 72, 153, 0.6)',
            boxShadow: '0 0 10px rgba(236, 72, 153, 0.8)'
          }}
        />
      ))}
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  content: {
    textAlign: 'center',
    zIndex: 10,
    padding: '40px'
  },
  title: {
    fontSize: '72px',
    fontWeight: 'bold',
    marginBottom: '20px',
    background: 'linear-gradient(135deg, #00bfff, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  subtitle: {
    fontSize: '24px',
    marginBottom: '10px',
    color: '#00bfff'
  },
  description: {
    fontSize: '16px',
    marginBottom: '40px',
    color: 'rgba(255, 255, 255, 0.7)'
  },
  button: {
    fontSize: '18px'
  },
  stars: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0
  },
  star: {
    position: 'absolute',
    width: '2px',
    height: '2px',
    background: 'white',
    borderRadius: '50%',
    animation: 'twinkle 3s infinite'
  }
};

export default Intro;
