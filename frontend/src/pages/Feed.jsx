import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import FloatingButton from '../components/FloatingButton';

const Feed = () => {
  const { posts, users, likePost, addComment } = useApp();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState({});

  const getUserById = (userId) => users.find(u => u.id === userId);

  const handleLike = (postId) => {
    likePost(postId, 'user1');
  };

  const handleComment = (postId) => {
    if (commentText[postId]?.trim()) {
      addComment(postId, {
        id: `c${Date.now()}`,
        userId: 'user1',
        text: commentText[postId],
        timestamp: new Date().toISOString()
      });
      setCommentText({ ...commentText, [postId]: '' });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 className="text-gradient" style={styles.title}>Aura Feed</h1>
        <p style={styles.subtitle}>Welcome back, {user?.username}! ✨</p>
      </div>

      <motion.div 
        style={styles.storiesBar} 
        className="glass"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          style={styles.story}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div style={styles.storyAvatar}>+</div>
          <span style={styles.storyLabel}>Your Story</span>
        </motion.div>
        {users.slice(0, 7).map((u, i) => (
          <motion.div 
            key={u.id} 
            style={styles.story}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              style={styles.storyAvatar}
              animate={{ 
                boxShadow: [
                  "0 0 0 2px rgba(0, 191, 255, 0.5)",
                  "0 0 0 4px rgba(236, 72, 153, 0.5)",
                  "0 0 0 2px rgba(0, 191, 255, 0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {u.name.charAt(0)}
            </motion.div>
            <span style={styles.storyLabel}>{u.name.split(' ')[0]}</span>
          </motion.div>
        ))}
      </motion.div>

      <div style={styles.postsContainer}>
        {posts.map((post, index) => {
          const postUser = getUserById(post.userId);
          return (
            <motion.div
              key={post.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={styles.postCard}
            >
              <div style={styles.postHeader}>
                <div style={styles.userInfo}>
                  <div style={styles.avatar}>{postUser?.name.charAt(0)}</div>
                  <div>
                    <div style={styles.userName}>{postUser?.name}</div>
                    <div style={styles.postTime}>
                      {new Date(post.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>

              <div style={styles.postMedia}>
                {post.type === 'image' ? '🖼️ Image' : '🎥 Video'}
              </div>

              <div style={styles.postActions}>
                <button
                  onClick={() => handleLike(post.id)}
                  style={styles.actionBtn}
                  className={post.likes.includes('user1') ? 'liked' : ''}
                >
                  ❤️ {post.likes.length}
                </button>
                <button style={styles.actionBtn}>💬 {post.comments.length}</button>
                <button style={styles.actionBtn}>🚀 Share</button>
              </div>

              <div style={styles.caption}>
                <strong>{postUser?.name}</strong> {post.caption}
              </div>

              {post.comments.length > 0 && (
                <div style={styles.comments}>
                  {post.comments.map(comment => {
                    const commentUser = getUserById(comment.userId);
                    return (
                      <div key={comment.id} style={styles.comment}>
                        <strong>{commentUser?.name}</strong> {comment.text}
                      </div>
                    );
                  })}
                </div>
              )}

              <div style={styles.addComment}>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText[post.id] || ''}
                  onChange={(e) => setCommentText({ ...commentText, [post.id]: e.target.value })}
                  style={styles.commentInput}
                />
                <button
                  onClick={() => handleComment(post.id)}
                  style={styles.postCommentBtn}
                >
                  Post
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <FloatingButton 
        onClick={() => {
          const newPost = {
            id: `post${Date.now()}`,
            userId: 'user1',
            campus: 'chitkara',
            clubId: 'gfg',
            type: 'image',
            mediaUrl: '/assets/posts/new-post.jpg',
            caption: `New post by ${user?.username}! 🚀 #Aura #CampusLife`,
            likes: [],
            comments: [],
            createdAt: new Date().toISOString()
          };
          addPost(newPost);
          alert('🎉 Post created successfully! +50 Aura Points');
        }}
        icon="✨"
        label="Create Post"
      />
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.7)'
  },
  storiesBar: {
    display: 'flex',
    gap: '15px',
    padding: '20px',
    marginBottom: '20px',
    overflowX: 'auto'
  },
  story: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    minWidth: '70px',
    cursor: 'pointer'
  },
  storyAvatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #ec4899)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: 'bold'
  },
  storyLabel: {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.8)'
  },
  postsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  postCard: {
    padding: '0'
  },
  postHeader: {
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  userInfo: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #6b21a8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
  },
  userName: {
    fontWeight: '600',
    fontSize: '14px'
  },
  postTime: {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.5)'
  },
  postMedia: {
    width: '100%',
    height: '400px',
    background: 'rgba(0, 0, 0, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px'
  },
  postActions: {
    padding: '15px',
    display: 'flex',
    gap: '15px'
  },
  actionBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  },
  caption: {
    padding: '0 15px 10px',
    fontSize: '14px',
    lineHeight: '1.5'
  },
  comments: {
    padding: '0 15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  comment: {
    fontSize: '14px',
    lineHeight: '1.4'
  },
  addComment: {
    padding: '15px',
    display: 'flex',
    gap: '10px',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
  },
  commentInput: {
    flex: 1,
    padding: '8px 12px',
    fontSize: '14px'
  },
  postCommentBtn: {
    background: 'none',
    border: 'none',
    color: '#00bfff',
    fontWeight: '600',
    cursor: 'pointer'
  }
};

export default Feed;
