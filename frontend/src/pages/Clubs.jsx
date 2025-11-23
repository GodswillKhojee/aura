import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

const Clubs = () => {
  const { clubs, joinedClubs, joinClub, leaveClub } = useApp();
  const [notification, setNotification] = useState('');

  const handleJoinClub = (clubId, clubName) => {
    const success = joinClub(clubId);
    if (success) {
      setNotification(`🎉 Successfully joined ${clubName}! +100 Aura Points`);
      setTimeout(() => setNotification(''), 3000);
    }
  };

  const handleLeaveClub = (clubId, clubName) => {
    leaveClub(clubId);
    setNotification(`Left ${clubName}`);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div style={styles.container}>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={styles.notification}
          className="glass"
        >
          {notification}
        </motion.div>
      )}
      
      <div style={styles.header}>
        <h1 className="text-gradient" style={styles.title}>Aura Clubs</h1>
        <p style={styles.subtitle}>Join communities that match your vibe ✨</p>
      </div>

      <div style={styles.grid}>
        {clubs.map((club, index) => (
          <motion.div
            key={club.id}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            style={styles.clubCard}
          >
            <div style={styles.clubHeader}>
              <div style={styles.clubLogo}>{club.name.charAt(0)}</div>
              <div>
                <h3 style={styles.clubName}>{club.name}</h3>
                <p style={styles.members}>👥 {club.members} members</p>
              </div>
            </div>

            <p style={styles.description}>{club.description}</p>

            <div style={styles.events}>
              <h4 style={styles.eventsTitle}>Upcoming Events</h4>
              {club.upcomingEvents.map(event => (
                <div key={event.id} style={styles.event}>
                  <div style={styles.eventIcon}>📅</div>
                  <div>
                    <div style={styles.eventTitle}>{event.title}</div>
                    <div style={styles.eventDate}>
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {joinedClubs.includes(club.id) ? (
              <motion.button
                className="btn-secondary"
                onClick={() => handleLeaveClub(club.id, club.name)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={styles.joinBtn}
              >
                ✓ Joined
              </motion.button>
            ) : (
              <motion.button
                className="btn-primary"
                onClick={() => handleJoinClub(club.id, club.name)}
                whileHover={{ 
                  scale: 1.08,
                  rotate: [0, -2, 2, 0]
                }}
                whileTap={{ scale: 0.92 }}
                animate={{
                  boxShadow: [
                    "0 0 10px rgba(0, 191, 255, 0.3)",
                    "0 0 20px rgba(236, 72, 153, 0.5)",
                    "0 0 10px rgba(0, 191, 255, 0.3)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={styles.joinBtn}
              >
                Join Club 🚀
              </motion.button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '25px'
  },
  clubCard: {
    padding: '25px'
  },
  clubHeader: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
    marginBottom: '20px'
  },
  clubLogo: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #6b21a8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: 'bold'
  },
  clubName: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '5px'
  },
  members: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.6)'
  },
  description: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '20px'
  },
  events: {
    marginBottom: '20px'
  },
  eventsTitle: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '12px'
  },
  event: {
    display: 'flex',
    gap: '12px',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '8px',
    marginBottom: '8px'
  },
  eventIcon: {
    fontSize: '20px'
  },
  eventTitle: {
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '3px'
  },
  eventDate: {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.5)'
  },
  joinBtn: {
    width: '100%'
  },
  notification: {
    position: 'fixed',
    top: '100px',
    right: '20px',
    padding: '15px 25px',
    borderRadius: '12px',
    zIndex: 1000,
    fontSize: '14px',
    fontWeight: '600',
    boxShadow: '0 10px 30px rgba(0, 191, 255, 0.4)'
  }
};

export default Clubs;
