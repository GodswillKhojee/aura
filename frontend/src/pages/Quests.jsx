import { useState } from 'react';
import { motion } from 'framer-motion';
import { quests } from '../data/quests';
import { useApp } from '../context/AppContext';

const Quests = () => {
  const { completedQuests, completeQuest } = useApp();
  const [notification, setNotification] = useState('');

  const handleStartQuest = (questId, questTitle, points, badge) => {
    const success = completeQuest(questId, points);
    if (success) {
      setNotification(`🎉 Quest Completed! Earned ${points} points and "${badge}" badge!`);
      setTimeout(() => setNotification(''), 4000);
    }
  };

  return (
    <div style={styles.container}>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          style={styles.notification}
          className="glass"
        >
          {notification}
        </motion.div>
      )}
      
      <div style={styles.header}>
        <h1 className="text-gradient" style={styles.title}>Cosmic Quests</h1>
        <p style={styles.subtitle}>Complete quests to earn Aura points and badges 🎯</p>
      </div>

      <div style={styles.grid}>
        {quests.map((quest, index) => {
          const isCompleted = completedQuests.includes(quest.id);
          return (
            <motion.div
              key={quest.id}
              className="card"
              initial={{ opacity: 0, y: 50, rotateX: -45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                delay: index * 0.12,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: isCompleted ? 1.02 : 1.05,
                rotateY: 5,
                boxShadow: isCompleted 
                  ? "0 15px 40px rgba(0, 255, 136, 0.3)"
                  : "0 20px 50px rgba(0, 191, 255, 0.4)"
              }}
              style={{
                ...styles.questCard,
                opacity: isCompleted ? 0.8 : 1,
                border: isCompleted 
                  ? '2px solid rgba(0, 255, 136, 0.3)'
                  : '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div style={styles.questHeader}>
                <div style={styles.questIcon}>
                  {isCompleted ? '✅' : '🎯'}
                </div>
                <div style={styles.questPoints}>+{quest.points}</div>
              </div>

              <h3 style={styles.questTitle}>{quest.title}</h3>
              <p style={styles.questDesc}>{quest.description}</p>

              <div style={styles.questReward}>
                <span style={styles.rewardLabel}>Reward:</span>
                <span style={styles.rewardBadge}>🏆 {quest.badge}</span>
              </div>

              <div style={styles.questProgress}>
                <div style={styles.progressLabel}>
                  {quest.completedBy.length} users completed
                </div>
              </div>

              {!isCompleted && (
                <motion.button
                  className="btn-primary"
                  onClick={() => handleStartQuest(quest.id, quest.title, quest.points, quest.badge)}
                  whileHover={{ 
                    scale: 1.08,
                    rotate: [0, -5, 5, 0]
                  }}
                  whileTap={{ scale: 0.92 }}
                  animate={{
                    boxShadow: [
                      "0 0 15px rgba(0, 191, 255, 0.4)",
                      "0 0 30px rgba(236, 72, 153, 0.6)",
                      "0 0 15px rgba(0, 191, 255, 0.4)"
                    ]
                  }}
                  transition={{ 
                    boxShadow: { duration: 2, repeat: Infinity },
                    default: { duration: 0.3 }
                  }}
                  style={styles.startBtn}
                >
                  Start Quest 🎯
                </motion.button>
              )}

              {isCompleted && (
                <motion.div 
                  style={styles.completedBadge}
                  animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      "0 0 10px rgba(0, 255, 136, 0.3)",
                      "0 0 20px rgba(0, 255, 136, 0.6)",
                      "0 0 10px rgba(0, 255, 136, 0.3)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✨ Completed ✨
                </motion.div>
              )}
            </motion.div>
          );
        })}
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
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '25px'
  },
  questCard: {
    padding: '25px'
  },
  questHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  questIcon: {
    fontSize: '48px'
  },
  questPoints: {
    fontSize: '24px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #00bfff, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  questTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '12px'
  },
  questDesc: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '20px'
  },
  questReward: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '15px',
    padding: '12px',
    background: 'rgba(0, 191, 255, 0.1)',
    borderRadius: '8px'
  },
  rewardLabel: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)'
  },
  rewardBadge: {
    fontSize: '14px',
    fontWeight: '600'
  },
  questProgress: {
    marginBottom: '15px'
  },
  progressLabel: {
    fontSize: '13px',
    color: 'rgba(255, 255, 255, 0.6)'
  },
  startBtn: {
    width: '100%'
  },
  completedBadge: {
    padding: '12px',
    textAlign: 'center',
    background: 'rgba(0, 255, 0, 0.1)',
    borderRadius: '8px',
    color: '#00ff88',
    fontWeight: '600'
  },
  notification: {
    position: 'fixed',
    top: '100px',
    right: '20px',
    padding: '20px 30px',
    borderRadius: '12px',
    zIndex: 1000,
    fontSize: '15px',
    fontWeight: '600',
    boxShadow: '0 10px 40px rgba(0, 255, 136, 0.6)',
    background: 'linear-gradient(135deg, rgba(0, 191, 255, 0.2), rgba(0, 255, 136, 0.2))',
    maxWidth: '350px'
  }
};

export default Quests;
