import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { users, posts, auraScore, joinedClubs } = useApp();
  const { user } = useAuth();
  
  const currentUser = users[0];
  const userPosts = posts.filter(p => p.userId === currentUser.id);

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 15
        }}
        className="glass"
        style={styles.profileCard}
      >
        <div style={styles.header}>
          <motion.div 
            style={styles.avatar}
            animate={{
              boxShadow: [
                "0 0 20px rgba(0, 191, 255, 0.5)",
                "0 0 40px rgba(236, 72, 153, 0.8)",
                "0 0 20px rgba(0, 191, 255, 0.5)"
              ],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            whileHover={{ scale: 1.1, rotate: 360 }}
          >
            {currentUser.name.charAt(0)}
          </motion.div>
          <motion.h2 
            style={styles.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {currentUser.name}
          </motion.h2>
          <motion.p 
            style={styles.email}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {currentUser.email}
          </motion.p>
          <motion.p 
            style={styles.bio}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {currentUser.bio}
          </motion.p>
        </div>

        <div style={styles.stats}>
          <motion.div 
            style={styles.stat}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div 
              style={styles.statValue}
              animate={{ 
                textShadow: [
                  "0 0 10px rgba(0, 191, 255, 0.5)",
                  "0 0 20px rgba(236, 72, 153, 0.8)",
                  "0 0 10px rgba(0, 191, 255, 0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {auraScore}
            </motion.div>
            <div style={styles.statLabel}>Aura Score</div>
          </motion.div>
          <motion.div 
            style={styles.stat}
            whileHover={{ scale: 1.1 }}
          >
            <div style={styles.statValue}>{userPosts.length}</div>
            <div style={styles.statLabel}>Posts</div>
          </motion.div>
          <motion.div 
            style={styles.stat}
            whileHover={{ scale: 1.1 }}
          >
            <div style={styles.statValue}>{joinedClubs.length}</div>
            <div style={styles.statLabel}>Clubs</div>
          </motion.div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Badges</h3>
          <div style={styles.badges}>
            {currentUser.badges.map((badge, i) => (
              <div key={i} className="glass" style={styles.badge}>
                🏆 {badge}
              </div>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Current Mood</h3>
          <div className="glass" style={styles.mood}>
            ✨ {currentUser.mood}
          </div>
        </div>
      </motion.div>

      <div style={styles.postsGrid}>
        <h3 style={styles.gridTitle}>My Posts</h3>
        <div style={styles.grid}>
          {userPosts.map((post, i) => (
            <motion.div
              key={post.id}
              className="card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              style={styles.postItem}
            >
              <div style={styles.postPreview}>
                {post.type === 'image' ? '🖼️' : '🎥'}
              </div>
              <div style={styles.postInfo}>
                <div>❤️ {post.likes.length}</div>
                <div>💬 {post.comments.length}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    '@media (max-width: 768px)': {
      padding: '10px'
    }
  },
  profileCard: {
    padding: '40px',
    marginBottom: '30px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  avatar: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #6b21a8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 auto 20px'
  },
  name: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '5px'
  },
  email: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: '15px'
  },
  bio: {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: '1.5'
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginBottom: '30px'
  },
  stat: {
    textAlign: 'center'
  },
  statValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #00bfff, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  statLabel: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: '5px'
  },
  section: {
    marginBottom: '25px'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '15px'
  },
  badges: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  badge: {
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: '500'
  },
  mood: {
    padding: '15px',
    fontSize: '16px',
    textAlign: 'center'
  },
  postsGrid: {
    marginTop: '30px'
  },
  gridTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    textAlign: 'center'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '15px'
  },
  postItem: {
    aspectRatio: '1',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '20px'
  },
  postPreview: {
    fontSize: '48px',
    textAlign: 'center'
  },
  postInfo: {
    display: 'flex',
    justifyContent: 'space-around',
    fontSize: '14px'
  }
};

export default Profile;
