import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

const Events = () => {
  const { events, attendingEvents, attendEvent, unattendEvent } = useApp();
  const [notification, setNotification] = useState('');

  const handleAttendEvent = (eventId, eventTitle) => {
    const success = attendEvent(eventId);
    if (success) {
      setNotification(`🎉 You're attending ${eventTitle}! +75 Aura Points`);
      setTimeout(() => setNotification(''), 3000);
    }
  };

  const handleUnattendEvent = (eventId, eventTitle) => {
    unattendEvent(eventId);
    setNotification(`Removed from ${eventTitle}`);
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
        <h1 className="text-gradient" style={styles.title}>Campus Events</h1>
        <p style={styles.subtitle}>Discover and join amazing events 🎉</p>
      </div>

      <div style={styles.grid}>
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            className="card"
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: 90 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ 
              delay: index * 0.15,
              type: "spring",
              stiffness: 80
            }}
            whileHover={{ 
              scale: 1.03,
              rotateZ: 2,
              boxShadow: "0 25px 50px rgba(236, 72, 153, 0.3)"
            }}
            style={styles.eventCard}
          >
            <div style={styles.eventImage}>
              🎪
            </div>

            <div style={styles.eventContent}>
              <h3 style={styles.eventTitle}>{event.title}</h3>
              <p style={styles.eventDesc}>{event.description}</p>

              <div style={styles.eventDetails}>
                <div style={styles.detail}>
                  <span style={styles.detailIcon}>📅</span>
                  <span>{new Date(event.date).toLocaleString()}</span>
                </div>
                <div style={styles.detail}>
                  <span style={styles.detailIcon}>📍</span>
                  <span>{event.location}</span>
                </div>
                <div style={styles.detail}>
                  <span style={styles.detailIcon}>👥</span>
                  <span>{event.attendees.length} / {event.maxAttendees} attending</span>
                </div>
              </div>

              {attendingEvents.includes(event.id) ? (
                <motion.button
                  className="btn-secondary"
                  onClick={() => handleUnattendEvent(event.id, event.title)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={styles.attendBtn}
                >
                  ✓ Attending
                </motion.button>
              ) : (
                <motion.button
                  className="btn-primary"
                  onClick={() => handleAttendEvent(event.id, event.title)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={styles.attendBtn}
                >
                  Attend Event 🎉
                </motion.button>
              )}
            </div>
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
    gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
    gap: '25px'
  },
  eventCard: {
    overflow: 'hidden',
    padding: '0'
  },
  eventImage: {
    width: '100%',
    height: '200px',
    background: 'linear-gradient(135deg, rgba(0, 191, 255, 0.2), rgba(107, 33, 168, 0.2))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '64px'
  },
  eventContent: {
    padding: '25px'
  },
  eventTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '12px'
  },
  eventDesc: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '20px'
  },
  eventDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px'
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.8)'
  },
  detailIcon: {
    fontSize: '18px'
  },
  attendBtn: {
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

export default Events;
