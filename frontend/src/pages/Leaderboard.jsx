import { motion } from 'framer-motion';
import { leaderboard } from '../data/leaderboard';
import { users } from '../data/users';

const Leaderboard = () => {
  const getUserById = (userId) => users.find(u => u.id === userId);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 className="text-gradient" style={styles.title}>Aura Leaderboard</h1>
        <p style={styles.subtitle}>Top cosmic contributors 🌟</p>
      </div>

      <motion.div
        className="glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.leaderboardCard}
      >
        {leaderboard.map((entry, index) => {
          const user = getUserById(entry.userId);
          return (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, x: -100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{
                scale: 1.03,
                x: 10,
                boxShadow: index < 3 
                  ? "0 10px 40px rgba(255, 215, 0, 0.4)"
                  : "0 10px 30px rgba(0, 191, 255, 0.3)"
              }}
              style={{
                ...styles.entry,
                background: index < 3 
                  ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(236, 72, 153, 0.1))'
                  : 'rgba(255, 255, 255, 0.03)'
              }}
              className={index < 3 ? 'top-three' : ''}
            >
              <motion.div 
                style={styles.rank}
                animate={index < 3 ? {
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && `#${entry.rank}`}
              </motion.div>

              <div style={styles.avatar}>
                {user?.name.charAt(0)}
              </div>

              <div style={styles.userInfo}>
                <div style={styles.userName}>{user?.name}</div>
                <div style={styles.userBadges}>
                  {user?.badges.map((badge, i) => (
                    <span key={i} style={styles.badge}>🏆 {badge}</span>
                  ))}
                </div>
              </div>

              <div style={styles.points}>
                <div style={styles.pointsValue}>{entry.points}</div>
                <div style={styles.pointsLabel}>Aura Points</div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  title: {
    fontSize: '42px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '18px',
    color: 'rgba(255, 255, 255, 0.7)'
  },
  leaderboardCard: {
    padding: '20px'
  },
  entry: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '20px',
    marginBottom: '15px',
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '12px',
    transition: 'all 0.3s ease'
  },
  rank: {
    fontSize: '32px',
    fontWeight: 'bold',
    minWidth: '60px',
    textAlign: 'center'
  },
  avatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #6b21a8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: 'bold'
  },
  userInfo: {
    flex: 1
  },
  userName: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '8px'
  },
  userBadges: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  badge: {
    fontSize: '12px',
    padding: '4px 10px',
    background: 'rgba(0, 191, 255, 0.2)',
    borderRadius: '8px'
  },
  points: {
    textAlign: 'right'
  },
  pointsValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #00bfff, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  pointsLabel: {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: '4px'
  }
};

export default Leaderboard;
