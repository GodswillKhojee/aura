import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { campuses } from '../data/campuses';
import { useApp } from '../context/AppContext';

const CampusSelection = () => {
  const navigate = useNavigate();
  const { setSelectedCampus } = useApp();

  const handleCampusSelect = (campus) => {
    setSelectedCampus(campus);
    navigate('/auth');
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.content}
      >
        <h1 className="text-gradient" style={styles.title}>
          Select Your Campus
        </h1>
        <p style={styles.subtitle}>Choose your cosmic community</p>

        <div style={styles.grid}>
          {campuses.map((campus, index) => (
            <motion.div
              key={campus.id}
              className="card"
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ 
                delay: index * 0.15,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              whileHover={{ 
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                boxShadow: "0 20px 50px rgba(0, 191, 255, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCampusSelect(campus)}
              style={styles.campusCard}
            >
              <motion.div 
                style={styles.logoPlaceholder}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(0, 191, 255, 0.5)",
                    "0 0 40px rgba(236, 72, 153, 0.8)",
                    "0 0 20px rgba(0, 191, 255, 0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {campus.name.charAt(0)}
              </motion.div>
              <motion.h3 
                style={styles.campusName}
                whileHover={{ scale: 1.1, color: '#00bfff' }}
              >
                {campus.name}
              </motion.h3>
              <motion.div
                style={styles.selectBadge}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1, scale: 1.2 }}
              >
                Click to Select ✨
              </motion.div>
            </motion.div>
          ))}
        </div>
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
  content: {
    maxWidth: '1200px',
    width: '100%',
    textAlign: 'center'
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '18px',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '40px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  },
  campusCard: {
    cursor: 'pointer',
    padding: '40px 20px',
    textAlign: 'center'
  },
  logoPlaceholder: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #6b21a8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 auto 20px'
  },
  campusName: {
    fontSize: '20px',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  selectBadge: {
    marginTop: '10px',
    fontSize: '12px',
    color: '#00bfff',
    fontWeight: '500'
  }
};

export default CampusSelection;
